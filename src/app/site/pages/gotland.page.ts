import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  CxButtonComponent,
  CxDividerComponent,
  CxHeroComponent,
  CxImageGalleryComponent,
  CxStackComponent,
  type CxGalleryImage,
} from '@mikaelcedergren/cx-framework';
import { FAUNAPOOLEN_COMMERCIAL } from '../content/faunapoolen-commercial';
import { FAUNAPOOLEN_EDITORIAL } from '../content/faunapoolen-editorial';
import {
  FAUNAPOOLEN_EVIDENCE_COPY,
  FAUNAPOOLEN_TESTIMONIALS,
} from '../content/faunapoolen-evidence';
import {
  GOTLAND_AFTER,
  GOTLAND_BEFORE,
  GOTLAND_COPY,
  GOTLAND_MEDIA,
  GOTLAND_STORIES,
  type GotlandPhoto,
} from '../content/faunapoolen-gotland';
import { CertificationStripComponent } from '../sections/certification-strip.component';
import { GotlandFilmComponent } from '../sections/gotland-film.component';
import { SitePage } from '../site-page';
import { SiteShellComponent } from '../site-shell.component';
@Component({
  selector: 'fp-gotland-page',
  imports: [
    CertificationStripComponent,
    CxButtonComponent,
    CxDividerComponent,
    CxHeroComponent,
    CxImageGalleryComponent,
    CxStackComponent,
    SiteShellComponent,
    GotlandFilmComponent,
  ],
  templateUrl: './gotland.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GotlandPage extends SitePage {
  protected readonly projectPhoto = GOTLAND_MEDIA.find((item) => item.kind === 'photo')!;
  protected readonly testimonials = FAUNAPOOLEN_TESTIMONIALS;
  protected readonly evidence = FAUNAPOOLEN_EVIDENCE_COPY;
  protected readonly editorial = FAUNAPOOLEN_EDITORIAL;

  protected readonly commercial = FAUNAPOOLEN_COMMERCIAL;
  protected readonly gotlandCopy = GOTLAND_COPY;
  protected readonly gotlandBefore = GOTLAND_BEFORE;
  protected readonly gotlandAfter = GOTLAND_AFTER;
  protected readonly gotlandStories = GOTLAND_STORIES;
  protected readonly beforePhotos = this.gallery(
    GOTLAND_BEFORE.photos,
    '(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) calc((100vw - 72px) / 2), 578px',
  );
  protected readonly gotlandPhotos = this.gallery(
    GOTLAND_MEDIA.filter((item) => item.kind === 'photo'),
    '(max-width: 767px) 50vw, 400px',
    5,
  );

  private gallery(photos: readonly GotlandPhoto[], sizes: string, eager = 0): CxGalleryImage[] {
    return photos.map(({ src, preview, width, height, alt }, index) => ({
      src,
      preview,
      width,
      height,
      alt,
      srcset: preview + ' ' + width / 2 + 'w, ' + src + ' ' + width + 'w',
      sizes,
      loading: index < eager ? 'eager' : 'lazy',
      ariaLabel: this.gotlandCopy.enlarge + ': ' + alt,
    }));
  }
}
