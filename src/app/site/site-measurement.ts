import { FAUNAPOOLEN_SERVICES } from './content/faunapoolen-editorial';
import {
  cxImportCookiePreferences,
  type CxCookieChoice,
  type CxCookiePurposes,
} from '@mikaelcedergren/cx-framework';
import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { PUBLIC_CANONICAL_PATHS, FOOTBALL_LANDING_PATHS } from '../../../server/src/public-routes';
import { SiteMarketing } from './site-marketing';

type Preference = 'unset' | 'allowed' | 'denied';
type EventName =
  | 'page_view'
  | 'package_comparison_view'
  | 'package_interest'
  | 'enquiry_start'
  | 'generate_lead'
  | 'enquiry_error';
type EventContext = {
  packageId?: string;
  service?: string;
  error?: 'validation' | 'rate_limit' | 'unconfirmed';
};
type MeasurementWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  'ga-disable-G-E1BFSP43WZ'?: boolean;
};
// Existing public GA4 property. Advertising tags are intentionally not activated by analytics consent.
const PROPERTY = 'G-E1BFSP43WZ';
// Account-side collection restrictions were rechecked on 6 November 2026.
// The owner authorized the enabled release for controlled live payload verification.
const GOOGLE_COLLECTION_REVIEWED: boolean = true;
const paths = new Set([...PUBLIC_CANONICAL_PATHS, ...FOOTBALL_LANDING_PATHS]);
const sourceGroups = ['direct', 'internal', 'search', 'referral', 'paid'] as const;
type SourceGroup = (typeof sourceGroups)[number];

/** Read only after consent; retain a category, never campaign strings or click identifiers. */
function visitSource(location: Location, referrer: string): SourceGroup {
  const query = new URLSearchParams(location.search);
  const medium = query.get('utm_medium')?.toLowerCase();
  if (
    ['gclid', 'dclid', 'gbraid', 'wbraid', 'msclkid'].some((key) => query.get(key)) ||
    ['cpc', 'ppc', 'paidsearch', 'paid_search', 'paid_social', 'display', 'cpm', 'paid'].includes(
      medium ?? '',
    )
  )
    return 'paid';
  try {
    const previous = new URL(referrer);
    if (previous.host === location.host) return 'internal';
    return /(^|\.)google\.[a-z.]+$|(^|\.)bing\.com$|(^|\.)duckduckgo\.com$/.test(previous.hostname)
      ? 'search'
      : 'referral';
  } catch {
    return 'direct';
  }
}

/** Optional public-site measurement. No requests, cookies or visit storage before opt-in. */
@Injectable({ providedIn: 'root' })
export class SiteMeasurement {
  private readonly marketing = inject(SiteMarketing);
  private readonly document = inject(DOCUMENT);
  readonly localPreview = ['localhost', '127.0.0.1', '[::1]'].includes(
    this.document.defaultView?.location.hostname ?? '',
  );
  readonly preference = signal<Preference>('unset');
  readonly available = signal(false);
  readonly purposes = computed<CxCookiePurposes>(() => {
    if (this.available()) return this.marketing.available() ? 'both' : 'statistics';
    return this.marketing.available() ? 'marketing' : 'essential';
  });
  private initialized = false;
  private configured = false;
  private readonly once = new Set<string>();
  private landingPath = '';
  private source: SourceGroup = 'direct';

  initialize(): void {
    this.marketing.initialize();
    if (this.initialized || !this.document.defaultView) return;
    this.initialized = true;
    const hostname = this.document.defaultView.location.hostname;
    this.available.set(
      this.localPreview || (GOOGLE_COLLECTION_REVIEWED && hostname === 'faunapoolen.se'),
    );
    try {
      const storage = this.document.defaultView.localStorage;
      const previous = (key: string) => {
        const value = storage.getItem(key);
        return value === 'allowed' ? true : value === 'denied' ? false : undefined;
      };
      const statistics = previous('fp-analytics-consent-v1');
      const marketing = previous('fp-marketing-consent-v1');
      if (statistics !== undefined || marketing !== undefined) {
        cxImportCookiePreferences(storage, { statistics, marketing });
        storage.removeItem('fp-analytics-consent-v1');
        storage.removeItem('fp-marketing-consent-v1');
      }
    } catch {
      /* Optional tracking stays off when preferences cannot be read. */
    }
  }

  applyConsent(choice: CxCookieChoice): void {
    this.marketing.choose(choice.marketing ? 'allowed' : 'denied');
    const value = choice.statistics ? 'allowed' : 'denied';
    if (!this.available() || value === this.preference()) return;
    this.preference.set(value);
    const browser = this.document.defaultView as MeasurementWindow | null;
    if (!browser) return;
    if (value === 'allowed') {
      this.enable();
      this.track('page_view');
    } else {
      browser['ga-disable-G-E1BFSP43WZ'] = true;
      browser.gtag?.('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      });
      this.once.clear();
      this.landingPath = '';
      this.source = 'direct';
      try {
        browser.sessionStorage.removeItem('fp-analytics-visit');
      } catch {
        /* Optional storage. */
      }
      for (const cookie of this.document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) continue;
        for (const domain of ['', '; domain=faunapoolen.se', '; domain=.faunapoolen.se']) {
          this.document.cookie = `${name}=; max-age=0; path=/${domain}; SameSite=Lax`;
        }
      }
    }
  }

  private publicPath(): string | undefined {
    const raw = this.document.defaultView?.location.pathname;
    if (!raw) return undefined;
    const path = paths.has(raw) ? raw : raw + '/';
    return paths.has(path) ? path : undefined;
  }

  private enable(): void {
    const browser = this.document.defaultView as MeasurementWindow | null;
    const path = this.publicPath();
    if (!browser || !path) return;
    browser['ga-disable-G-E1BFSP43WZ'] = false;
    if (!this.landingPath) {
      this.landingPath = path;
      this.source = visitSource(browser.location, this.document.referrer);
      try {
        const previous = JSON.parse(browser.sessionStorage.getItem('fp-analytics-visit') ?? 'null');
        if (previous && paths.has(previous.path) && sourceGroups.includes(previous.source)) {
          this.landingPath = previous.path;
          this.source = previous.source;
        }
        browser.sessionStorage.setItem(
          'fp-analytics-visit',
          JSON.stringify({ path: this.landingPath, source: this.source }),
        );
      } catch {
        /* No tracking depends on storage working. */
      }
    }
    // Local and isolated verification exposes the same event contract without contacting Google.
    if (browser.location.hostname !== 'faunapoolen.se' || !GOOGLE_COLLECTION_REVIEWED) return;
    if (this.configured) {
      browser.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    this.configured = true;
    browser.dataLayer ??= [];
    browser.gtag = function () {
      browser.dataLayer!.push(arguments);
    };
    browser.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    browser.gtag('js', new Date());
    browser.gtag('consent', 'update', { analytics_storage: 'granted' });
    browser.gtag('config', PROPERTY, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 15552000,
      page_location: 'https://faunapoolen.se' + path,
      page_referrer: '',
    });
    const script = this.document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + PROPERTY;
    this.document.head.appendChild(script);
  }

  track(name: EventName, context: EventContext = {}): void {
    if (name === 'page_view') this.marketing.track('PageView');
    if (name === 'generate_lead') this.marketing.track('Lead');
    const browser = this.document.defaultView as MeasurementWindow | null;
    const path = this.publicPath();
    if (!browser || !path || !this.available() || this.preference() !== 'allowed') return;
    this.enable();
    const key = `${name}:${path}`;
    if (['page_view', 'package_comparison_view', 'enquiry_start'].includes(name)) {
      if (this.once.has(key)) return;
      this.once.add(key);
    }
    const data = {
      page_location: 'https://faunapoolen.se' + path,
      page_referrer: '',
      page_title: this.document.title,
      language: this.document.documentElement.lang,
      landing_path: this.landingPath,
      source_group: this.source,
      ...(context.packageId && ['glade', 'summer', 'horizon', 'unsure'].includes(context.packageId)
        ? { package_id: context.packageId }
        : {}),
      ...(context.service && FAUNAPOOLEN_SERVICES.some((item) => item.id === context.service)
        ? { service: context.service }
        : {}),
      ...(context.error ? { error_category: context.error } : {}),
    };
    browser.dispatchEvent(
      new CustomEvent('faunapoolen:measurement', { detail: { name, ...data } }),
    );
    if (browser.location.hostname === 'faunapoolen.se' && GOOGLE_COLLECTION_REVIEWED)
      browser.gtag?.('event', name, data);
  }
}
