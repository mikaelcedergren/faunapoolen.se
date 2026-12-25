import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  CxButtonComponent,
  CxExpansionPanelComponent,
  CxGridComponent,
  CxInlineComponent,
  CxHeroComponent,
  CxLightboxComponent,
  CxMastheadComponent,
  CxParallaxDirective,
  CxStackComponent,
  type CxLightboxFile,
} from '@mikaelcedergren/cx-framework';
import { FAUNAPOOLEN_CONTACT } from '../content/faunapoolen-contact';
import { chapters, quotation, type Proposal, type Photograph } from './proposal';

@Component({
  selector: 'fp-proposal',
  imports: [
    NgTemplateOutlet,
    CxButtonComponent,
    CxExpansionPanelComponent,
    CxGridComponent,
    CxInlineComponent,
    CxHeroComponent,
    CxLightboxComponent,
    CxMastheadComponent,
    CxParallaxDirective,
    CxStackComponent,
  ],
  templateUrl: './proposal.page.html',
  styleUrl: './proposal.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProposalPage {
  private readonly route = inject(ActivatedRoute).snapshot;
  protected readonly project = this.route.data['proposal'] as Proposal;
  protected readonly path = '/' + this.route.url.map((s) => s.path).join('/');
  private readonly directory = this.route.data['directory'] as string;
  protected readonly contact = FAUNAPOOLEN_CONTACT;
  protected readonly quote = quotation(this.project.investment);
  protected readonly chapters = chapters(this.project).map((item) => ({
    ...item,
    href: this.path + '#' + item.id,
  }));
  protected readonly gallery = signal<CxLightboxFile[]>([]);
  protected readonly current = signal(0);
  protected readonly opened = signal(false);

  protected source(photo: Photograph) {
    return this.directory + photo.file + '.webp';
  }

  protected enlarge(event: MouseEvent, photos: Photograph[], index: number) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)
      return;
    event.preventDefault();
    this.gallery.set(
      photos.map((photo) => ({
        name: photo.file + '.webp',
        src: this.source(photo),
        alt: photo.description,
        caption: photo.caption,
      })),
    );
    this.current.set(index);
    this.opened.set(true);
  }
}
