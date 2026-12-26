import { mountProposals } from './proposals.js';
import type { SiteClient } from './aquahub.js';
import { submission } from './enquiry-service.js';
import compression from 'compression';
import { log } from './logging.js';
import {
  apiNotFoundMiddleware,
  jsonErrorMiddleware,
} from '@mikaelcedergren/cx-framework/server/errors';
import { healthMiddleware } from '@mikaelcedergren/cx-framework/server/health';
import { createOriginGuard } from '@mikaelcedergren/cx-framework/server/origin';
import { requestIdMiddleware } from '@mikaelcedergren/cx-framework/server/request-id';
import {
  hardenApplication,
  noindexHeader,
  securityHeaders,
} from '@mikaelcedergren/cx-framework/server/security';
import {
  SERVER_IDENTITY_PATH,
  serverReleaseIdentityMiddleware,
  type ServerReleaseIdentity,
} from '@mikaelcedergren/cx-framework/server/server-identity';
import type { BrowserServing } from '@mikaelcedergren/cx-framework/server/static-files';
import express from 'express';
import { mountFaunapoolenBrowser } from './browser-serving.js';
import {
  ENQUIRY_REQUEST_BODY_LIMIT,
  FAUNAPOOLEN_PRODUCT_ID,
  PRIVATE_NOINDEX_PATHS,
} from './constants.js';
import type { FaunapoolenEnvironment } from './environment.js';
function baseApp(
  environment: FaunapoolenEnvironment,
  identity: ServerReleaseIdentity | undefined,
  ready: () => boolean,
) {
  const app = express();
  hardenApplication(app);
  app.disable('etag');
  app.use(securityHeaders({ frameOptions: 'SAMEORIGIN' }));
  app.use(
    requestIdMiddleware(environment.isProduction ? { trustedProxyAddress: '127.0.0.1' } : {}),
  );
  app.use(noindexHeader(PRIVATE_NOINDEX_PATHS));
  app.use(compression());

  app.get('/healthz', healthMiddleware(FAUNAPOOLEN_PRODUCT_ID, environment.port, ready));
  if (identity) app.get(SERVER_IDENTITY_PATH, serverReleaseIdentityMiddleware(identity));

  return app;
}
export function publicApplication(
  environment: FaunapoolenEnvironment,
  identity: ServerReleaseIdentity | undefined,
  browser: BrowserServing,
  hub: SiteClient,
) {
  const app = baseApp(environment, identity, () => true);
  const prefix = 'platforms/faunapoolen';
  hub.mount(app, {
    '': prefix + '/campaigns',
    campaigns: prefix + '/campaigns',
    customers: prefix + '/customers',
    packages: prefix,
    'social-posts': prefix + '/social',
    enquiries: prefix + '/enquiries',
  });
  mountProposals(app, hub, browser, environment.isProduction);
  const origin = createOriginGuard({
    allowedOrigins: environment.mutationOrigins,
    allowMissingOrigin: false,
  });
  app.get('/api/packages', async (req, res) => {
    const after = req.query['after'];
    if (after !== undefined && (typeof after !== 'string' || !/^\d{1,15}$/.test(after)))
      return res.sendStatus(400);
    const response = await hub.request(
      '/packages' + (after === undefined ? '' : '?after=' + after),
    );
    if (response.status === 204) return res.status(204).end();
    const data = (await response.json()) as { revision: number; packages: unknown[] };
    if (
      !Number.isSafeInteger(data.revision) ||
      !Array.isArray(data.packages) ||
      data.packages.length !== 3
    )
      return res.sendStatus(503);
    res.set('X-Price-Feed', 'wait-v1');
    return res.json(data);
  });
  app.post(
    '/api/enquiries',
    origin,
    express.json({ limit: ENQUIRY_REQUEST_BODY_LIMIT, inflate: false }),
    async (req, res) => {
      if (req.get('X-Form-Test-Code') !== undefined) return res.sendStatus(400);
      const input = submission(req.body);
      const receipt = await hub.json<{ id: string }>('/enquiries', req.body);
      if (receipt.id !== input.requestId) return res.sendStatus(503);
      return res.status(201).json({ id: receipt.id });
    },
  );
  app.post(
    '/api/enquiries/test',
    origin,
    express.json({ limit: ENQUIRY_REQUEST_BODY_LIMIT, inflate: false }),
    async (req, res) => {
      const input = submission(req.body);
      const reference = await hub.submitTest(req.get('X-Form-Test-Code') ?? '', req.body);
      return res.status(202).json({ id: input.requestId, reference, test: true });
    },
  );
  // Design Studio is still a private preview. Keep the published site at its existing exposure.
  if (environment.isProduction) app.use('/design', (_req, res) => res.sendStatus(404));
  else
    app.post(
      '/api/studio/:action',
      origin,
      express.json({ limit: '2400kb', inflate: false }),
      async (req, res) => {
        if (!['open', 'delete', 'update', 'consultation', 'save'].includes(req.params.action))
          return res.sendStatus(404);
        return res.json(
          await hub.json('/studio/' + req.params.action, req.body, {
            'X-Design-Authorization': req.get('authorization') ?? '',
          }),
        );
      },
    );
  app.use('/api', apiNotFoundMiddleware());
  mountFaunapoolenBrowser(app, environment, browser);
  app.use(jsonErrorMiddleware({ logger: log }));
  return app;
}
