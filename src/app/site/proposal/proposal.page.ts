import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  CxButtonComponent,
  CxExpansionPanelComponent,
  CxGridComponent,
  CxInlineComponent,
  CxHeroComponent,
  CxImageGalleryComponent,
  CxMastheadComponent,
  CxParallaxDirective,
  CxRevealDirective,
  CxStackComponent,
  type CxGalleryImage,
} from '@mikaelcedergren/cx-framework';
import { FAUNAPOOLEN_CONTACT } from '../content/faunapoolen-contact';
import {
  chapters,
  photoCandidates,
  photoFile,
  quotation,
  scopeSummary,
  type Proposal,
  type Photograph,
} from './proposal';

@Component({
  selector: 'fp-proposal',
  imports: [
    NgTemplateOutlet,
    CxButtonComponent,
    CxExpansionPanelComponent,
    CxGridComponent,
    CxInlineComponent,
    CxHeroComponent,
    CxImageGalleryComponent,
    CxMastheadComponent,
    CxParallaxDirective,
    CxRevealDirective,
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
  private readonly images: Map<string, string> = this.route.data['images'];
  protected readonly print = window.matchMedia('print').matches && this.project.downloadable;
  protected readonly pdf = this.project.downloadable ? this.directory + 'proposal.pdf' : undefined;
  protected readonly printChapters = [
    {
      ...this.project.introduction,
      photos: [this.project.before, this.project.atmosphere].filter((p): p is Photograph => !!p),
    },
    {
      ...this.project.design,
      photos: [this.project.design.plan, ...this.project.design.photos].filter(
        (p): p is Photograph => !!p,
      ),
    },
    this.project.planting,
    this.project.materials,
    this.project.water && { ...this.project.water, photos: [this.project.water.photo] },
  ];
  protected readonly contact = FAUNAPOOLEN_CONTACT;
  protected readonly scope = scopeSummary(this.project.scope);
  protected readonly quote = quotation(this.project.investment);
  protected readonly chapters = chapters(this.project).map((item) => ({
    ...item,
    href: this.path + '#' + item.id,
  }));
  protected readonly photos = {
    before: this.gallery(this.project.before ? [this.project.before] : []),
    plan: this.gallery(this.project.design.plan ? [this.project.design.plan] : []),
    design: this.gallery(this.project.design.photos),
    planting: this.gallery(this.project.planting?.photos),
    materials: this.gallery(this.project.materials?.photos),
    water: this.gallery(this.project.water ? [this.project.water.photo] : []),
  };

  protected source(photo: Photograph) {
    return this.images.get(photoFile(photo)) ?? this.directory + photoFile(photo);
  }

  protected candidates(photo: Photograph, portrait = false) {
    return photoCandidates(this.directory, photo, portrait);
  }

  private gallery(photos: Photograph[] = []): CxGalleryImage[] {
    return photos.map((photo) => ({
      src: this.source(photo),
      srcset: this.candidates(photo) ?? undefined,
      sizes: 'auto, (max-width: 720px) 96vw, 560px',
      width: photo.width,
      height: photo.height,
      alt: photo.description,
      ariaLabel: 'Enlarge ' + (photo.caption || photo.description),
      caption: photo.caption,
      detail: photo.detail,
    }));
  }
}
