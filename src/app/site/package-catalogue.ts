import { LANGUAGE_LOCALES } from '../../../server/src/public-routes';
import { afterNextRender, computed, Injectable, signal, DestroyRef, inject } from '@angular/core';
import type { PackageCatalogue } from '../../../server/src/package-contracts';
import { FAUNAPOOLEN_PACKAGES, type FaunapoolenPackage } from './content/faunapoolen-content';
import { activeLanguage } from './language';

/** The browser reads current prices. Prerendering never freezes an obsolete offer into HTML. */
@Injectable({ providedIn: 'root' })
export class PublicPackageCatalogue {
  readonly value = signal<PackageCatalogue | undefined>(undefined);
  readonly loading = signal(true);
  readonly error = signal(false);
  private readonly locale = activeLanguage();
  private readonly currency = new Intl.NumberFormat(LANGUAGE_LOCALES[this.locale], {
    style: 'currency',
    currency: 'SEK',
    maximumFractionDigits: 0,
  });
  readonly packages = computed<readonly FaunapoolenPackage[]>(() =>
    (this.value()?.packages ?? []).map((values) => ({
      ...FAUNAPOOLEN_PACKAGES.find((item) => item.id === values.id)!,
      id: values.id,
      name: values.titles[this.locale],
      price: values.price,
    })),
  );
  readonly startingPriceText = computed(() => {
    const smallest = this.packages().find((item) => item.id === 'glade');
    if (!smallest) return '';
    const price = this.price(smallest);
    return $localize`:@@site.guideQuestions.startingPrice:Our smallest nature pool package starts at ${price}:PRICE:, excluding VAT and shipping.`;
  });
  money(value: number): string {
    return this.currency.format(value);
  }
  price(item: FaunapoolenPackage): string {
    return this.money(item.price);
  }
  private readonly lifetime = new AbortController();
  private following = false;
  private async follow() {
    if (this.following) return;
    this.following = true;
    const signal = this.lifetime.signal;
    let delay = 1000;
    while (!signal.aborted) {
      try {
        const revision = this.value()?.revision;
        const response = await fetch(
          '/api/packages' + (revision === undefined ? '' : '?after=' + revision),
          { cache: 'no-store', signal: AbortSignal.any([signal, AbortSignal.timeout(32000)]) },
        );
        if (response.status === 204) continue;
        if (!response.ok || response.headers.get('X-Price-Feed') !== 'wait-v1') throw new Error();
        const value = (await response.json()) as PackageCatalogue;
        if (!this.valid(value) || value.revision === revision) throw new Error();
        if (!signal.aborted && this.value()?.revision === revision) this.acceptSaved(value);
        delay = 1000;
      } catch {
        if (signal.aborted) return;
        this.error.set(true);
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay = Math.min(10000, delay * 2);
        if (!signal.aborted) await this.reload();
      }
    }
  }
  private valid(value: PackageCatalogue) {
    return (
      Number.isSafeInteger(value?.revision) &&
      value.revision >= 1 &&
      Array.isArray(value.packages) &&
      value.packages.length === 3 &&
      value.packages.every(
        (entry, index) =>
          entry?.id === ['glade', 'summer', 'horizon'][index] &&
          Number.isSafeInteger(entry.price) &&
          entry.price > 0 &&
          entry.price <= 100000000 &&
          Object.keys(LANGUAGE_LOCALES).every(
            (language) =>
              typeof entry.titles?.[language as keyof typeof entry.titles] === 'string' &&
              entry.titles[language as keyof typeof entry.titles].trim(),
          ),
      )
    );
  }
  private pending?: Promise<void>;
  private loadVersion = 0;
  constructor() {
    inject(DestroyRef).onDestroy(() => this.lifetime.abort());
    afterNextRender(() => void this.reload());
  }
  acceptSaved(value: PackageCatalogue): void {
    // A read started before this save must not replace its newer values.
    this.loadVersion++;
    this.pending = undefined;
    this.value.set(value);
    this.loading.set(false);
    this.error.set(false);
  }
  reload(): Promise<void> {
    if (this.pending) return this.pending;
    const version = ++this.loadVersion;
    this.loading.set(true);
    this.error.set(false);
    this.pending = (async () => {
      try {
        const response = await fetch('/api/packages', {
          cache: 'no-store',
          signal: AbortSignal.timeout(15000),
        });
        if (!response.ok) throw new Error('Packages unavailable');
        const value = (await response.json()) as PackageCatalogue;
        if (!this.valid(value)) throw new Error('Invalid packages');
        if (version === this.loadVersion) {
          this.value.set(value);
          if (response.headers.get('X-Price-Feed') === 'wait-v1') void this.follow();
        }
      } catch {
        if (version === this.loadVersion) {
          this.value.set(undefined);
          this.error.set(true);
        }
      } finally {
        if (version === this.loadVersion) {
          this.loading.set(false);
          this.pending = undefined;
        }
      }
    })();
    return this.pending;
  }
}
