import type { Route } from '@angular/router';
import type { PageSeo } from '../../shared/seo';
import type { Proposal } from './proposal';

type DraftMessage = { type: string; project: Proposal; images: Record<string, Blob> };

// Draft data stays in the signed-in browser. The URL contains no credential and
// the website's server can only fetch published revisions.
async function draft() {
  const source = window.parent;
  if (source === window) return;
  const origins =
    location.hostname === 'faunapoolen.se'
      ? ['https://aquahub.me']
      : ['http://127.0.0.1:4325', 'http://localhost:4325'];
  return new Promise<DraftMessage | undefined>((resolve) => {
    function finish(message?: DraftMessage) {
      clearTimeout(timer);
      window.removeEventListener('message', receive);
      resolve(message);
    }
    function receive(event: MessageEvent<DraftMessage>) {
      if (
        event.source === source &&
        origins.includes(event.origin) &&
        event.data?.type === 'aquahub:draft'
      )
        finish(event.data);
    }
    const timer = setTimeout(() => finish(), 45000);
    window.addEventListener('message', receive);
    for (const origin of origins) source.postMessage('faunapoolen:request-draft', origin);
  });
}

export async function previewRoute(location: Location): Promise<Route | undefined> {
  // Only the loopback Angular proxy can reach the session-protected preview.
  // Published URLs always use the selected public revision, even in development.
  const draftId =
    location.origin === 'http://127.0.0.1:4240'
      ? /^\/proposal\/draft\/([a-f0-9-]{36})\/?$/.exec(location.pathname)?.[1]
      : undefined;
  const code = draftId
    ? 'draft/' + draftId
    : /^\/proposal\/([\w-]{32}|draft)\/?$/.exec(location.pathname)?.[1];
  if (!code || !['127.0.0.1', 'localhost', 'faunapoolen.se'].includes(location.hostname)) return;
  const directory = draftId
    ? '/api/admin/faunapoolen/proposals/' + draftId + '/preview/'
    : '/_proposal/' + code + '/';
  let proposal: Proposal;
  const images = new Map<string, string>();
  if (code === 'draft') {
    const message = await draft();
    if (!message) return;
    proposal = { ...message.project, downloadable: false };
    for (const [name, blob] of Object.entries(message.images))
      images.set(name, URL.createObjectURL(blob));
  } else {
    const response = await fetch(directory + 'proposal.json', {
      cache: 'no-store',
      referrerPolicy: 'no-referrer',
    });
    if (draftId && response.status === 401) {
      location.replace(
        'http://127.0.0.1:4325/admin/platforms/faunapoolen/proposals?preview=' +
          draftId +
          location.hash,
      );
      return;
    }
    if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) return;
    proposal = await response.json();
  }
  return {
    path: 'proposal/' + code,
    pathMatch: 'full',
    loadComponent: () => import('./proposal.page').then((m) => m.ProposalPage),
    title: 'Your garden proposal | Faunapoolen',
    data: {
      proposal,
      directory,
      images,
      seo: {
        path: location.pathname,
        description: '',
        contentLanguage: 'en',
        private: true,
      } satisfies PageSeo,
    },
  };
}
