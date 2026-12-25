import type { Route } from '@angular/router';
import type { PageSeo } from '../../shared/seo';
import type { Proposal } from './proposal';

// Only the opt-in loopback preview serves these files. Never register the real
// client record in the public route catalogue, prerender or translation files.
export async function previewRoute(location: Location): Promise<Route | undefined> {
  const code = /^\/proposal\/([\w-]{32})\/?$/.exec(location.pathname)?.[1];
  if (!code || !['127.0.0.1', 'localhost'].includes(location.hostname)) return;
  const directory = '/_proposal/' + code + '/';
  const response = await fetch(directory + 'proposal.json', { cache: 'no-store' });
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return;
  const proposal: Proposal = await response.json();
  return {
    path: 'proposal/' + code,
    pathMatch: 'full',
    loadComponent: () => import('./proposal.page').then((m) => m.ProposalPage),
    title: 'Your garden proposal | Faunapoolen',
    data: {
      proposal,
      directory,
      seo: {
        path: location.pathname,
        description: '',
        contentLanguage: 'en',
        private: true,
      } satisfies PageSeo,
    },
  };
}
