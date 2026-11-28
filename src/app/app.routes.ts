import type { Routes } from '@angular/router';
import { footballRoutes } from './site/landing/football/football.routes';
import { siteRoutes } from './site/site.routes';
import type { PageSeo } from './shared/seo';
import { LEGACY_REDIRECTS, publicLanguageFromPath } from '../../server/src/public-routes';
import { activeLanguage, languageBase } from './site/language';

const base = languageBase(activeLanguage());
const notFound = {
  loadComponent: () =>
    import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  title: '404 | Faunapoolen',
  data: { seo: { path: '/404.html', description: '', noindex: true } satisfies PageSeo },
};

export const routes: Routes = [
  ...(base === '/'
    ? [
        {
          path: 'design',
          loadComponent: () => import('./site/design/design.page').then((m) => m.DesignStudioPage),
          title: 'Design studio | Faunapoolen',
          data: {
            seo: {
              path: '/design/',
              enPath: '/design/',
              contentLanguage: 'en',
              languages: ['en'],
              description: 'Try a nature pool in three different gardens.',
              noindex: true,
            } satisfies PageSeo,
          },
        },
      ]
    : []),
  ...[
    'admin',
    'admin/enquiries',
    'admin/customers',
    'admin/packages',
    'admin/campaigns',
    'admin/social-posts',
  ].map((path) => ({
    path,
    canDeactivate: [(component: { canLeave(): Promise<boolean> }) => component.canLeave()],
    loadComponent: () => import('./pages/admin/admin.component').then((m) => m.AdminComponent),
    title: 'Admin | Faunapoolen',
    data: { seo: { path: '/admin/', description: '', private: true } satisfies PageSeo },
  })),
  ...siteRoutes,
  ...footballRoutes,
  ...Object.entries(LEGACY_REDIRECTS)
    .filter(([from]) =>
      base === '/' ? publicLanguageFromPath(from) === 'sv' : from.startsWith(base),
    )
    .map(([from, to]) => ({
      path: from.slice(base.length),
      pathMatch: 'full' as const,
      redirectTo: to.slice(base.length),
    })),
  { path: '404.html', ...notFound },
  { path: '**', ...notFound },
];
