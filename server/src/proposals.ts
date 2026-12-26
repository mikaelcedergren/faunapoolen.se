import type { Express } from 'express';
import type { BrowserServing } from '@mikaelcedergren/cx-framework/server/static-files';
import type { SiteClient } from './aquahub.js';

export function mountProposals(
  app: Express,
  hub: SiteClient,
  browser: BrowserServing,
  production: boolean,
) {
  app.use(['/proposal', '/_proposal'], (_req, res, next) => {
    res.set({
      'Cache-Control': 'private, no-store',
      'X-Accel-Expires': '0',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
      'X-Content-Type-Options': 'nosniff',
    });
    next();
  });
  app.get('/proposal/:code', async (req, res) => {
    const code = req.params.code;
    if (code === 'draft') {
      res.removeHeader('X-Frame-Options');
      res.set(
        'Content-Security-Policy',
        'frame-ancestors ' +
          (production ? 'https://aquahub.me' : 'http://127.0.0.1:4325 http://localhost:4325'),
      );
    } else {
      if (!/^[\w-]{32}$/.test(code)) return res.sendStatus(404);
      // A withdrawn or unknown link must fail before loading the application.
      const response = await hub.request('/proposals/' + code + '/proposal.json');
      await response.body?.cancel();
    }
    return browser.sendFileForRequest(req, res, 'index.csr.html');
  });
  app.get('/_proposal/:code/:file', async (req, res) => {
    const { code, file } = req.params;
    if (
      !/^[\w-]{32}$/.test(code) ||
      !/^(?:proposal\.(?:json|pdf)|[\w-]{1,100}\.(?:webp|avif))$/.test(file)
    )
      return res.sendStatus(404);
    const path = '/proposals/' + code + '/' + file;
    if (file === 'proposal.json') return res.json(await hub.json(path));
    await hub.asset(res, path, [
      file === 'proposal.pdf'
        ? 'application/pdf'
        : file.endsWith('.webp')
          ? 'image/webp'
          : 'image/avif',
    ]);
    return;
  });
  app.use(['/proposal', '/_proposal'], (_req, res) => res.sendStatus(404));
}
