import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  CxHeroComponent,
  CxListComponent,
  CxListItemComponent,
} from '@mikaelcedergren/cx-framework';
import { FAUNAPOOLEN_COMMERCIAL } from '../content/faunapoolen-commercial';
import { FAUNAPOOLEN_EDITORIAL } from '../content/faunapoolen-editorial';
import { PublicPackageCatalogue } from '../package-catalogue';
import { FAUNAPOOLEN_EVIDENCE_COPY } from '../content/faunapoolen-evidence';
import { FAQ_ITEMS, FAQ_TITLE } from '../content/faunapoolen-faq';
import { SitePage } from '../site-page';
import { SiteShellComponent } from '../site-shell.component';

@Component({
  selector: 'fp-faq-page',
  imports: [CxHeroComponent, CxListComponent, CxListItemComponent, SiteShellComponent],
  templateUrl: './faq.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqPage extends SitePage {
  protected readonly catalogue = inject(PublicPackageCatalogue);
  protected readonly evidence = FAUNAPOOLEN_EVIDENCE_COPY;
  protected readonly editorial = FAUNAPOOLEN_EDITORIAL;

  protected readonly commercial = FAUNAPOOLEN_COMMERCIAL;
  protected readonly title = FAQ_TITLE;
  protected readonly items = FAQ_ITEMS;
}
