import type { Express, Response as Reply } from 'express';
import { HttpError } from '@mikaelcedergren/cx-framework/server/errors';
const site = 'faunapoolen';
const unavailable = () =>
  new HttpError({
    status: 503,
    code: 'hub_unavailable',
    message: 'Temporarily unavailable. Please try again.',
  });
export function siteConnection(env: NodeJS.ProcessEnv, scope: string) {
  if (
    scope === 'test' &&
    env['NODE_ENV'] === 'test' &&
    env['CX_DATA_MODE'] === 'isolated' &&
    env['AQUAHUB_FIXTURE_PORT'] !== undefined
  ) {
    const port = Number(env['AQUAHUB_FIXTURE_PORT']);
    if (
      !Number.isInteger(port) ||
      port < 10240 ||
      port > 65535 ||
      !/^[a-zA-Z0-9_-]{43}$/.test(env['AQUAHUB_FIXTURE_KEY'] ?? '')
    )
      throw new Error('Invalid isolated connection.');
    return createSiteClient(port, env['AQUAHUB_FIXTURE_KEY']!);
  }
  const production = env['AQUAHUB_PRODUCTION_TOKEN'],
    development = env['AQUAHUB_DEVELOPMENT_TOKEN'];
  if (
    (scope === 'validation' || (scope === 'test' && env['NODE_ENV'] === 'test')) &&
    env['CX_DATA_MODE'] === 'isolated'
  )
    return createSiteClient(0, '');
  if (
    !production ||
    !development ||
    production === development ||
    ![production, development].every((key) => /^[A-Za-z0-9_-]{32,128}$/.test(key)) ||
    !['development', 'production'].includes(scope) ||
    ['ADMIN_PASSWORD', 'SESSION_SECRET', 'ADMIN_USERNAME'].some((key) => env[key] !== undefined)
  )
    throw new Error('Invalid AquaHub site configuration.');
  return createSiteClient(
    scope === 'production' ? 3080 : 4325,
    scope === 'production' ? production : development,
  );
}
// Paths and headers come from the individual handlers. Never forward the browser's URL or cookies.
export function createSiteClient(port: number, token: string) {
  const base = 'http://127.0.0.1:' + port + '/api/sites/' + site + '/v1';
  async function request(path: string, body?: unknown, headers: Record<string, string> = {}) {
    // Isolated browser and release checks may render empty public data but never accept submissions.
    if (port === 0) {
      throw unavailable();
    }
    let result: Response;
    try {
      result = await fetch(base + path, {
        redirect: 'error',
        signal: AbortSignal.timeout(path.startsWith('/packages?') ? 30000 : 12000),
        headers: {
          ...headers,
          Authorization: 'Bearer ' + token,
          ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        },
        ...(body === undefined ? {} : { method: 'POST', body: JSON.stringify(body) }),
      });
    } catch {
      throw unavailable();
    }
    if (!result.ok) {
      await result.body?.cancel();
      if (![400, 404, 409, 413, 415, 422, 429].includes(result.status)) throw unavailable();
      throw new HttpError({
        status: result.status,
        code: 'public_request_rejected',
        message: result.status === 404 ? 'Not found.' : 'Check your request and try again.',
      });
    }
    return result;
  }
  async function json<T>(...args: Parameters<typeof request>): Promise<T> {
    const response = await request(...args);
    if (!response.headers.get('content-type')?.startsWith('application/json')) throw unavailable();
    try {
      return (await response.json()) as T;
    } catch {
      throw unavailable();
    }
  }
  async function asset(res: Reply, path: string, types: string[]) {
    const result = await request(path);
    const type = result.headers.get('content-type')?.split(';')[0];
    if (!type || !types.includes(type)) throw unavailable();
    const bytes = Buffer.from(await result.arrayBuffer());
    const disposition = result.headers.get('content-disposition');
    if (disposition && type === 'application/pdf') res.set('Content-Disposition', disposition);
    res
      .set({
        'Content-Type': type,
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': 'sandbox',
      })
      .send(bytes);
  }
  async function submitTest(launch: string, body: unknown) {
    if (!/^[a-zA-Z0-9_-]{43}$/.test(launch))
      throw new HttpError({
        code: 'test_expired',
        status: 409,
        message: 'Start a new test in AquaHub.',
      });
    const { authorization } = await json<{ authorization: string }>('/form-tests/exchange', {
      launch,
    });
    const test = await json<{ status: string; id: string }>('/form-tests/submit', body, {
      'X-AquaHub-Test': authorization,
    });
    if (test.status !== 'queued' || !test.id) throw unavailable();
    return test.id;
  }
  function mount(app: Express, links: Record<string, string>) {
    app.use('/api', (req, res, next) => {
      res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });
      if (req.get('X-AquaHub-Test') !== undefined || req.get('X-AquaHub-Launch') !== undefined)
        return res.sendStatus(400);
      return next();
    });
    app.all(/^\/(?:[a-z]{2}\/)?admin(?:\/.*)?$/i, (req, res) => {
      res.set({
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex, nofollow',
      });
      const key = req.path.replace(/^\/(?:[a-z]{2}\/)?admin\/?/i, '').replace(/\/$/, '');
      if (!['GET', 'HEAD'].includes(req.method) || !Object.hasOwn(links, key))
        return res.sendStatus(410);
      return res.redirect(
        302,
        (port === 3080 || port === 0 ? 'https://aquahub.me' : 'http://127.0.0.1:' + port) +
          '/admin/' +
          links[key],
      );
    });
  }
  return { request, json, asset, mount, submitTest };
}
export type SiteClient = ReturnType<typeof createSiteClient>;
