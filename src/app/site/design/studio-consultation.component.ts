import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import {
  CxDialogComponent,
  CxEmailFieldComponent,
  CxStackComponent,
  CxTextFieldComponent,
  CxTextAreaComponent,
} from '@mikaelcedergren/cx-framework';
import {
  STUDIO_FORM_VERSION,
  type EnquirySubmission,
} from '../../../../server/src/enquiry-contracts';
import {
  selectedExtras,
  estimateText,
  type StudioEmail,
  backgroundName,
  ITEMS,
  renderScene,
  type Scene,
} from './studio-scene';
import { StudioPrivate } from './studio-private';

@Component({
  selector: 'fp-studio-consultation',
  imports: [
    CxDialogComponent,
    CxEmailFieldComponent,
    CxStackComponent,
    CxTextFieldComponent,
    CxTextAreaComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      figure {
        margin: 0;
        display: grid;
        gap: var(--space-xs);
      }
      figure img {
        width: 100%;
        max-height: 180px;
        object-fit: contain;
        background: var(--surface-alt);
        border-radius: var(--radius-sm);
      }
      details img {
        width: 160px;
        display: block;
      }
      p {
        margin: 0;
      }
    `,
  ],
  template: ` <cx-dialog
    variant="confirm"
    [open]="true"
    [heading]="sent() ? 'Consultation requested' : 'Request a consultation'"
    [primaryText]="sent() ? 'Back to the canvas' : pending() ? 'Retry request' : 'Send request'"
    [secondaryText]="sent() ? '' : 'Cancel'"
    [primaryLoading]="busy()"
    [primaryDisabled]="busy() || (!sent() && !preview())"
    [closeOnPrimary]="false"
    [closeOnSecondary]="false"
    [dismissOnClickOutside]="false"
    [dismissible]="!busy()"
    (dismissRequest)="busy() && $event.preventDefault()"
    (dismiss)="!busy() && closed.emit()"
    (secondary)="!busy() && closed.emit()"
    (primary)="sent() ? closed.emit() : submit()"
  >
    <cx-stack body gap="md">
      <figure>
        @if (preview()) {
          <img [src]="preview()" alt="Your garden consultation preview" />
        }
        <figcaption>{{ estimate() }}</figcaption>
        @if (extras().length) {
          <small>Quoted separately · {{ extras().join(', ') }}</small>
        }
      </figure>
      @if (sent()) {
        <p>We’ve received your garden design and will get back to you within 48 hours.</p>
        @if (emailPreview(); as m) {
          <details>
            <summary>Preview confirmation email</summary>
            <p>To {{ m.recipient }}</p>
            <strong>{{ m.subject }}</strong>
            <p>{{ m.message }}</p>
            <img [src]="m.thumbnail" alt="Submitted garden thumbnail" />
            <p>{{ m.estimate }}</p>
            @if (m.extras?.length) {
              <p>Quoted separately · {{ m.extras.join(', ') }}</p>
            }
            <a [href]="m.link">Open your private design</a>
            <p>Local preview only · No email sent.</p>
          </details>
        } @else {
          <p>Your confirmation and private edit link have been queued for {{ email() }}.</p>
        }
      } @else {
        <cx-text-field
          label="Name"
          autocomplete="name"
          [disabled]="locked()"
          [value]="name()"
          (valueChange)="name.set($event)"
          [validation]="
            attempted() && !validName() ? 'Enter a name of up to 120 characters.' : undefined
          "
        />
        <cx-email-field
          label="Email"
          [disabled]="locked()"
          [value]="email()"
          (valueChange)="email.set($event)"
          [validation]="attempted() && !validEmail() ? 'Enter a valid email address.' : undefined"
        />
        <cx-text-field
          label="Town or postcode"
          autocomplete="postal-code"
          [disabled]="locked()"
          [value]="location()"
          (valueChange)="location.set($event)"
          [validation]="
            attempted() && !validLocation()
              ? 'Enter a town or postcode of up to 160 characters.'
              : undefined
          "
        />
        <cx-text-area
          label="Message"
          [optional]="true"
          [maxLength]="1500"
          [minLines]="2"
          [disabled]="locked()"
          [value]="notes()"
          (valueChange)="notes.set($event)"
        />
        @if (error()) {
          <p role="alert">{{ error() }}</p>
        }
      }
    </cx-stack>
  </cx-dialog>`,
})
export class StudioConsultationComponent {
  private readonly cloud = inject(StudioPrivate);
  protected readonly preview = signal('');
  protected readonly emailPreview = signal<StudioEmail | undefined>(undefined);
  private frozen!: Scene;
  private startingPrice?: number;
  ngOnInit() {
    this.frozen = this.scene();
    this.startingPrice = this.price();
    void renderScene(this.frozen, 600)
      .then((canvas) => this.preview.set(canvas.toDataURL('image/jpeg', 0.84)))
      .catch(() =>
        this.error.set('The preview could not be loaded. Reopen the consultation to retry.'),
      );
  }
  protected extras() {
    return selectedExtras(this.frozen);
  }
  protected estimate() {
    return estimateText(this.frozen, this.startingPrice);
  }
  readonly scene = input.required<Scene>();
  readonly price = input<number>();
  readonly closed = output<void>();
  protected readonly busy = signal(false);
  protected readonly attempted = signal(false);
  protected readonly sent = signal(false);
  protected readonly pending = signal<EnquirySubmission | null>(null);
  protected readonly error = signal('');
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly location = signal('');
  protected readonly notes = signal('');
  protected locked() {
    return this.busy() || !!this.pending();
  }
  protected validName() {
    return !!this.name().trim() && this.name().trim().length <= 120;
  }
  protected validLocation() {
    return !!this.location().trim() && this.location().trim().length <= 160;
  }
  protected validEmail() {
    return (
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim()) && this.email().trim().length <= 254
    );
  }
  private async snapshot(): Promise<EnquirySubmission> {
    const scene = this.frozen,
      bg = scene.background;
    // Keep the immutable preview within the enquiry field limit.
    let thumb = '';
    for (const width of [192, 144, 96]) {
      const canvas = await renderScene(scene, width);
      thumb = canvas.toDataURL('image/jpeg', 0.48);
      if (thumb.length <= 4000) break;
    }
    if (thumb.length > 4000) throw new Error('Preview unavailable');
    const layers = scene.layers
      .map(
        (l, i) =>
          `${i + 1}. ${ITEMS[l.kind].name} · centre ${l.x.toFixed(1)}%, ${l.y.toFixed(1)}% · width ${l.width.toFixed(1)}% · ${l.view ? 'view ' + l.view : 'rotation ' + l.angle + '°'}`,
      )
      .join('\n');
    return {
      requestId: crypto.randomUUID(),
      language: 'en',
      formVersion: STUDIO_FORM_VERSION,
      name: this.name().trim(),
      email: this.email().trim(),
      fields: [
        { id: 'location', label: 'Town or postcode', value: this.location().trim() },
        { id: 'notes', label: 'Message', value: this.notes().trim() },
        {
          id: 'background',
          label: 'Garden background',
          value: `${backgroundName(bg)} · crop ${Math.round(bg.zoom)}% · centre ${bg.x.toFixed(1)}%, ${bg.y.toFixed(1)}%`,
        },
        { id: 'layers', label: 'Design, back to front', value: layers || 'Background only' },
        {
          id: 'estimate',
          label: 'Estimate at submission',
          value: this.estimate(),
        },
        ...(this.extras().length
          ? [{ id: 'extras', label: 'Quoted separately', value: this.extras().join(', ') }]
          : []),
        { id: 'studioSnapshot', label: 'Design snapshot', value: 'Included' },
        { id: 'designThumbnail', label: 'Garden preview', value: thumb },
      ],
    };
  }
  protected async submit() {
    if (this.busy() || this.sent()) return;
    this.attempted.set(true);
    if (!this.validName() || !this.validEmail() || !this.validLocation()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      const input = this.pending() ?? (await this.snapshot());
      this.pending.set(input);
      const receipt = await this.cloud.send(this.frozen, { enquiry: input });
      this.emailPreview.set(receipt.preview);
      this.sent.set(true);
    } catch (e) {
      this.error.set(
        e instanceof Error ? e.message : 'Your request couldn’t be confirmed. Try again.',
      );
    } finally {
      this.busy.set(false);
    }
  }
}
