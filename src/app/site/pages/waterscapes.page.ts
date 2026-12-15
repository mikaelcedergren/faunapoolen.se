import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  CxButtonComponent,
  CxHeroComponent,
  CxListComponent,
  CxListItemComponent,
  CxStackComponent,
} from '@mikaelcedergren/cx-framework';
import { NATURE_POOL_LANDING, POOL_ENQUIRY } from '../content/faunapoolen-landing';
import { WATER_GARDEN } from '../content/faunapoolen-waterscapes';
import { DirectContactComponent } from '../sections/direct-contact.component';
import { EnquiryFormComponent } from '../sections/enquiry-form.component';
import { ProcessComponent } from '../sections/process.component';
import { SitePage } from '../site-page';
import { SiteShellComponent } from '../site-shell.component';
@Component({
  selector: 'fp-waterscapes-page',
  imports: [
    CxButtonComponent,
    CxHeroComponent,
    ProcessComponent,
    DirectContactComponent,
    EnquiryFormComponent,
    CxStackComponent,
    SiteShellComponent,
    CxListComponent,
    CxListItemComponent,
  ],
  templateUrl: './waterscapes.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WaterscapesPage extends SitePage {
  protected readonly garden = WATER_GARDEN;
  protected readonly gardenEnquiryHref = this.routeFor('waterscapes') + '#consultation';
  protected readonly reassurance = NATURE_POOL_LANDING.reassurance;
  protected readonly followUp = POOL_ENQUIRY.followUp;
}
