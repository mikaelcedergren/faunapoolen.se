import { bootstrap } from './bootstrap';
async function start() {
  if (window.location.pathname.startsWith('/proposal/')) {
    const { previewRoute } = await import('./app/site/proposal/preview');
    const preview = await previewRoute(window.location);
    if (preview) (await import('./app/app.routes')).routes.unshift(preview);
  }
  await bootstrap();
}
void start().catch((err) => console.error(err));
