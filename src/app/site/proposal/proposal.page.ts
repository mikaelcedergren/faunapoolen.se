import {
  ChangeDetectionStrategy,
  Component,
  inject,
  afterNextRender,
  signal,
  ElementRef,
} from '@angular/core';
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
  photoRows,
  photoCandidates,
  photoFile,
  quotation,
  scopeSummary,
  hasScope,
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
  protected readonly printState = signal<'loading' | 'ready' | 'failed'>('loading');

  constructor() {
    if (!this.print) return;
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => {
      preparePaper(host).then(
        () => this.printState.set('ready'),
        () => this.printState.set('failed'),
      );
    });
  }

  protected readonly separateScene = !!(
    this.project.lifestyle ||
    (this.project.vision && this.project.atmosphere)
  );
  protected readonly printChapters = [
    {
      ...this.project.introduction,
      label: this.project.introduction.label || 'Your garden',
      photos: [
        this.project.before,
        this.separateScene ? undefined : this.project.atmosphere,
      ].filter((p): p is Photograph => !!p),
    },
    {
      ...this.project.design,
      label: this.project.design.label || 'Design',
    },
    this.project.planting,
    this.project.materials,
    this.project.water && { ...this.project.water, photos: [this.project.water.photo] },
  ].map(
    (chapter) =>
      chapter && {
        ...chapter,
        rows: photoRows(chapter.photos, chapter === this.project.planting ? 3 : 2),
      },
  );
  protected readonly contact = FAUNAPOOLEN_CONTACT;
  protected readonly showScope = hasScope(this.project.scope);
  protected readonly scope = scopeSummary(this.project.scope);
  protected readonly quote = quotation(this.project.investment);
  protected readonly chapters = chapters(this.project).map((item) => ({
    ...item,
    href: this.path + '#' + item.id,
  }));
  protected readonly photos = {
    before: this.gallery(this.project.before ? [this.project.before] : []),
    plan: this.gallery(this.project.design.plan ? [this.project.design.plan] : []),
    technicalPlan: this.gallery(
      this.project.design.technicalPlan ? [this.project.design.technicalPlan] : [],
    ),
    design: this.gallery(this.project.design.photos),
    planting: this.gallery(this.project.planting?.photos),
    materials: this.gallery(this.project.materials?.photos),
    water: this.gallery(this.project.water ? [this.project.water.photo] : []),
  };

  protected source(photo: Photograph) {
    return this.images.get(photoFile(photo)) ?? this.directory + photoFile(photo);
  }

  protected candidates(photo: Photograph, portrait = false) {
    return photoCandidates(this.directory, photo, portrait, this.images);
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

// Chromium can embed a multi-megabyte bitmap for each WebP. Size the print
// copy for its placement, leaving the published originals untouched.
async function preparePaper(host: HTMLElement) {
  await document.fonts.ready;
  const paper = host.querySelector('article.paper')!;
  const background = getComputedStyle(paper).backgroundColor;
  for (const image of paper.querySelectorAll('img')) {
    await image.decode();
    if (!image.hasAttribute('data-photo')) continue;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, Math.max(720, image.clientWidth * 2.1) / image.naturalWidth);
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw Error('Cannot prepare proposal photo');
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.src = canvas.toDataURL('image/jpeg', 0.9);
    await image.decode();
  }
}
