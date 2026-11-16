import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  CxButtonComponent,
  CxGridComponent,
  CxHeroComponent,
  CxInlineComponent,
  CxMastheadComponent,
  CxStackComponent,
  CX_THEMES,
} from '@mikaelcedergren/cx-framework';
import { CookieNoticeComponent } from '../../cookie-notice.component';
import { CertificationStripComponent } from '../../sections/certification-strip.component';
import { DirectContactComponent } from '../../sections/direct-contact.component';
import { EnquiryFormComponent } from '../../sections/enquiry-form.component';
import { SiteMeasurement } from '../../site-measurement';
import { SiteMarketing } from '../../site-marketing';
import type { FootballPage } from '../shared/landing-content';
import { FOOTBALL_PARTNERS, FOOTBALL_PRODUCTS } from './football-content';
import imageAssets from './football-images.json';

@Component({
  selector: 'fp-football-landing',
  imports: [
    CxButtonComponent,
    CxGridComponent,
    CxHeroComponent,
    CxInlineComponent,
    CxMastheadComponent,
    CxStackComponent,
    CookieNoticeComponent,
    CertificationStripComponent,
    DirectContactComponent,
    EnquiryFormComponent,
  ],
  templateUrl: './football.page.html',
  styleUrl: './football.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FootballLandingPage {
  protected readonly images: Record<string, { width: number; height: number; srcset: string }> =
    imageAssets;
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  protected readonly campaign = inject(ActivatedRoute).snapshot.data['campaign'] as FootballPage;
  protected readonly path = `/en/landing/football/${this.campaign.slug}/`;
  protected readonly contactHref = this.path + '#conversation';
  protected readonly formContext = { audience: this.campaign.audience, path: this.path };
  protected readonly partners = FOOTBALL_PARTNERS;
  protected readonly measurement = inject(SiteMeasurement);
  protected readonly marketing = inject(SiteMarketing);
  protected readonly sections = this.campaign.sections.map((section) => ({
    ...section,
    products: (section.productIds ?? []).map((id) => {
      const product = FOOTBALL_PRODUCTS.find((item) => item.id === id);
      if (!product) throw new Error(`Missing football product: ${id}`);
      return product;
    }),
  }));
  protected readonly navItems = [
    {
      id: 'opportunities',
      label: this.sections.some((s) => s.id === 'opportunities')
        ? 'Your opportunities'
        : 'Explore the concept',
      href:
        this.path +
        '#' +
        (this.sections.find((s) => s.id === 'opportunities')?.id ?? this.sections[0].id),
    },
    { id: 'funding', label: 'Funding', href: this.path + '#funding' },
  ];

  @HostListener('click', ['$event'])
  protected followSection(event: MouseEvent): void {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const href = (event.target as Element | null)?.closest('a')?.getAttribute('href');
    if (!href?.startsWith(this.path + '#')) return;
    const fragment = href.slice(this.path.length + 1);
    const target = this.document.getElementById(fragment);
    if (!target) return;
    event.preventDefault();
    void this.router.navigate([], { fragment, queryParamsHandling: 'preserve' }).then(() => {
      target.scrollIntoView({ block: 'start' });
      if (fragment === 'conversation')
        target.querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
    });
  }

  constructor() {
    const document = inject(DOCUMENT);
    for (const theme of CX_THEMES) document.documentElement.classList.remove(`theme-${theme.id}`);
    document.documentElement.classList.add('theme-aqua');
    afterNextRender(() => {
      this.measurement.initialize();
      this.marketing.initialize();
      this.measurement.track('page_view');
    });
  }
}
