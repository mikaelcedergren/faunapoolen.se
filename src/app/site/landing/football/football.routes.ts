import type { Routes } from '@angular/router';
import { FOOTBALL_LANDING_SLUGS } from '../../../../../server/src/public-routes';
import { activeLanguage } from '../../language';
import type { FootballPage } from '../shared/landing-content';
import { SITE_ORIGIN, type PageSeo } from '../../../shared/seo';

async function campaign(slug: string): Promise<FootballPage> {
  const { FOOTBALL_PAGES } = await import('./football-content');
  const page = FOOTBALL_PAGES.find((item) => item.slug === slug);
  if (!page) throw new Error(`Missing football landing page: ${slug}`);
  return page;
}

// Campaigns are intentionally English-only and absent from the indexable site catalogue.
export const footballRoutes: Routes =
  activeLanguage() === 'en'
    ? FOOTBALL_LANDING_SLUGS.map((slug) => ({
        path: `landing/football/${slug}`,
        pathMatch: 'full' as const,
        loadComponent: () => import('./football.page').then((m) => m.FootballLandingPage),
        title: async () => `${(await campaign(slug)).title} | Faunapoolen`,
        resolve: {
          campaign: () => campaign(slug),
          seo: async () => {
            const page = await campaign(slug);
            const { default: imageAssets } = await import('./football-images.json');
            const image = (imageAssets as Record<string, { width: number; height: number }>)[
              page.image.src
            ];
            return {
              path: `/landing/football/${slug}/`,
              description: page.intro,
              ogImage: SITE_ORIGIN + page.image.src,
              ogImageWidth: image.width,
              ogImageHeight: image.height,
              languages: ['en'],
              noindex: true,
            } satisfies PageSeo;
          },
        },
      }))
    : [];
