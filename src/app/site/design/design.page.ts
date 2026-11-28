import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import {
  CxButtonComponent,
  CxButtonGroupComponent,
  CxDialogComponent,
  CxNumberFieldComponent,
  CxSliderComponent,
} from '@mikaelcedergren/cx-framework';
import { StudioPrivate } from './studio-private';
import { PublicPackageCatalogue } from '../package-catalogue';
import { StudioConsultationComponent } from './studio-consultation.component';
import {
  clearDraft,
  hasDraft,
  layerImage,
  isUpright,
  selectedExtras,
  type StudioEmail,
  GARDENS,
  ITEMS,
  MAX_LAYERS,
  backgroundName,
  backgroundSize,
  backgroundSource,
  clamp,
  crop,
  exportGarden,
  importPhoto,
  initialScene,
  makeBackground,
  readScene,
  saveScene,
  type Background,
  type ItemKind,
  type Layer,
  type Scene,
} from './studio-scene';

type Mode = 'move' | 'size' | 'rotate';
interface Gesture {
  mode: Mode;
  id: string;
  pointer: number;
  before: Scene;
  rect: DOMRect;
  x: number;
  y: number;
  cx: number;
  cy: number;
}
@Component({
  selector: 'fp-design-studio',
  imports: [
    CxButtonComponent,
    CxButtonGroupComponent,
    CxDialogComponent,
    CxNumberFieldComponent,
    CxSliderComponent,
    StudioConsultationComponent,
  ],
  providers: [StudioPrivate],
  templateUrl: './design.page.html',
  styleUrl: './design.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesignStudioPage {
  protected readonly scene = signal(initialScene());
  protected readonly gardens = GARDENS;
  protected readonly items = ITEMS;
  protected readonly kinds = Object.keys(ITEMS) as ItemKind[];
  protected readonly name = backgroundName;
  protected readonly source = backgroundSource;
  protected readonly bgSize = computed(() => backgroundSize(this.scene().background));
  protected readonly hasPool = computed(() => this.scene().layers.some((l) => l.kind === 'pool'));
  protected readonly selected = signal<string | null>(null);
  protected readonly layer = computed(() =>
    this.scene().layers.find((l) => l.id === this.selected()),
  );
  protected readonly library = signal<'objects' | 'gardens'>('objects');
  protected readonly tabs = [
    { id: 'objects', label: 'Objects' },
    { id: 'gardens', label: 'Backgrounds' },
  ];
  protected readonly viewpoints = [
    { id: 'left', label: 'Left' },
    { id: 'front', label: 'Front' },
    { id: 'right', label: 'Right' },
  ];
  protected readonly image = layerImage;
  protected readonly upright = isUpright;
  protected readonly cloud = inject(StudioPrivate);
  protected readonly welcome = signal(true);
  protected readonly samplePicker = signal(false);
  protected readonly loading = signal(true);
  protected readonly extras = computed(() => selectedExtras(this.scene()));
  protected readonly email = signal('');
  protected readonly mail = signal<StudioEmail | undefined>(undefined);
  protected readonly mailSent = signal(false);
  protected readonly formError = signal('');
  private emailRequest = '';
  protected label(layer: Layer) {
    const siblings = this.scene().layers.filter((l) => l.kind === layer.kind);
    const base = ITEMS[layer.kind].name;
    return siblings.length > 1
      ? base + ' ' + (layer.instance ?? siblings.indexOf(layer) + 1)
      : base;
  }
  protected readonly views = [
    { id: 'design', label: 'Design' },
    { id: 'original', label: 'Original' },
  ];
  protected readonly original = signal(false);
  protected readonly layers = computed(() => [...this.scene().layers].reverse());
  protected readonly dialog = signal<'estimate' | 'consultation' | 'save' | 'delete' | null>(null);
  protected readonly busy = signal(false);
  protected readonly message = signal('');
  protected readonly saveError = signal(false);
  protected readonly over = signal(false);
  protected readonly guideX = signal(false);
  protected readonly guideY = signal(false);
  protected readonly catalogue = inject(PublicPackageCatalogue);
  protected readonly pack = computed(() =>
    this.catalogue.value()?.packages.find((p) => p.id === 'summer'),
  );
  protected readonly money = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
  protected readonly undoStack = signal<Scene[]>([]);
  protected readonly redoStack = signal<Scene[]>([]);
  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private gesture?: Gesture;
  private uploadVersion = 0;

  constructor() {
    afterNextRender(() => void this.initialize());
  }
  private async initialize() {
    this.cloud.initialize();
    try {
      const local = readScene();
      this.scene.set(local);
      this.welcome.set(!hasDraft());
      const saved = await this.cloud.restore(local);
      if (saved) {
        this.scene.set(saved);
        this.welcome.set(false);
        saveScene(saved);
      }
    } catch (e) {
      this.message.set(e instanceof Error ? e.message : 'Your saved garden could not be opened.');
    } finally {
      this.loading.set(false);
    }
  }
  protected start(sample: boolean, garden: Background['id'] = 'orchard') {
    this.scene.set(
      sample
        ? { ...initialScene(), background: makeBackground(garden) }
        : { background: makeBackground('blank'), layers: [] },
    );
    this.samplePicker.set(false);
    this.welcome.set(false);
    this.persist();
  }
  protected async reopen() {
    try {
      const saved = await this.cloud.restore(this.scene(), true);
      if (saved) {
        this.scene.set(saved);
        saveScene(saved);
        this.undoStack.set([]);
        this.redoStack.set([]);
        this.clear();
      }
    } catch (e) {
      this.message.set((e as Error).message);
    }
  }
  protected openSave() {
    this.formError.set('');
    this.mailSent.set(false);
    this.mail.set(undefined);
    this.emailRequest = crypto.randomUUID();
    this.dialog.set('save');
  }
  protected async sendLink() {
    if (this.busy()) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email().trim())) {
      this.formError.set('Enter a valid email address.');
      return;
    }
    this.busy.set(true);
    this.formError.set('');
    try {
      const r = await this.cloud.send(this.scene(), {
        email: this.email().trim(),
        requestId: this.emailRequest,
      });
      this.mail.set(r.preview);
      this.mailSent.set(true);
    } catch (e) {
      this.formError.set((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }
  protected async erase() {
    this.busy.set(true);
    try {
      await this.cloud.erase();
      clearDraft();
      this.scene.set(initialScene());
      this.clear();
      this.undoStack.set([]);
      this.redoStack.set([]);
      this.welcome.set(true);
      this.dialog.set(null);
      this.message.set('');
      this.email.set('');
      this.mail.set(undefined);
    } catch (e) {
      this.formError.set((e as Error).message);
    } finally {
      this.busy.set(false);
    }
  }
  @HostListener('window:hashchange') protected async openFragment() {
    if (this.loading() || !location.hash.startsWith('#edit=')) return;
    this.loading.set(true);
    try {
      const saved = await this.cloud.restore(this.scene());
      if (saved) {
        this.scene.set(saved);
        saveScene(saved);
        this.clear();
        this.undoStack.set([]);
        this.redoStack.set([]);
        this.welcome.set(false);
        this.dialog.set(null);
      }
    } catch (e) {
      this.message.set((e as Error).message);
    } finally {
      this.loading.set(false);
    }
  }
  private persist() {
    try {
      saveScene(this.scene());
      this.saveError.set(false);
    } catch {
      this.saveError.set(true);
    }
    this.cloud.changed(this.scene());
  }
  private record(before: Scene) {
    this.undoStack.update((s) => [...s.slice(-39), before]);
    this.redoStack.set([]);
    this.persist();
  }
  private change(next: Scene) {
    const before = this.scene();
    this.scene.set(next);
    this.record(before);
  }
  protected history(back: boolean) {
    const from = back ? this.undoStack : this.redoStack,
      to = back ? this.redoStack : this.undoStack;
    const next = from().at(-1);
    if (!next) return;
    to.update((s) => [...s.slice(-39), this.scene()]);
    from.update((s) => s.slice(0, -1));
    this.scene.set(next);
    this.reconcile();
    this.persist();
  }
  private reconcile() {
    if (this.selected() !== 'background' && !this.layer()) this.clear();
  }
  protected clear() {
    this.selected.set(null);
  }
  protected select(id: string) {
    this.original.set(false);
    this.selected.set(id);

    this.message.set('');
  }
  protected view(id: string) {
    this.original.set(id === 'original');
    this.clear();
  }
  protected setBackground(bg: Background) {
    this.uploadVersion++;
    this.change({ ...this.scene(), background: bg });
    this.select('background');
  }
  protected chooseBackground(id: Background['id']) {
    this.setBackground(makeBackground(id));
  }
  protected async upload(file?: File) {
    if (!file) return;
    const version = ++this.uploadVersion;
    try {
      const bg = await importPhoto(file);
      if (version === this.uploadVersion) {
        if (this.welcome()) this.start(false);
        this.setBackground(bg);
      }
    } catch {
      if (version === this.uploadVersion)
        this.message.set('Choose a readable JPG, PNG or WebP under 20 MB.');
    }
  }
  protected add(kind: ItemKind, x = 50, y = 60) {
    const scene = this.scene();
    const pool = kind === 'pool' ? scene.layers.find((l) => l.kind === 'pool') : undefined;
    if (pool) {
      this.select(pool.id);
      return;
    }
    if (scene.layers.length >= MAX_LAYERS) {
      this.message.set(
        'The canvas holds up to ' + MAX_LAYERS + ' objects. Remove one to add another.',
      );
      return;
    }
    const layer: Layer = {
      id: crypto.randomUUID(),
      kind,
      instance: this.nextInstance(kind),
      x,
      y,
      width: ITEMS[kind].width,
      angle: 0,
    };
    this.change({ ...scene, layers: [...scene.layers, layer] });
    this.select(layer.id);
  }
  private nextInstance(kind: ItemKind) {
    const peers = this.scene().layers.filter((l) => l.kind === kind);
    return 1 + Math.max(0, ...peers.map((l, i) => l.instance ?? i + 1));
  }
  protected duplicate() {
    const l = this.layer();
    if (!l || l.kind === 'pool') return;
    if (this.scene().layers.length >= MAX_LAYERS) {
      this.message.set('Remove an object before adding another.');
      return;
    }
    const copy = this.transformed(l, {
      id: crypto.randomUUID(),
      instance: this.nextInstance(l.kind),
      x: l.x + 3,
      y: l.y + 3,
    });
    this.change({ ...this.scene(), layers: [...this.scene().layers, copy] });
    this.select(copy.id);
  }
  protected dragAsset(e: DragEvent, id: string) {
    e.dataTransfer?.setData('application/x-faunapoolen-asset', id);
    if (e.dataTransfer) e.dataTransfer.effectAllowed = 'copy';
  }
  protected dragOver(e: DragEvent) {
    if (
      !e.dataTransfer?.types.some((t) => t === 'application/x-faunapoolen-asset' || t === 'Files')
    )
      return;
    e.preventDefault();
    this.over.set(true);
  }
  protected drop(e: DragEvent) {
    e.preventDefault();
    this.over.set(false);
    const data = e.dataTransfer;
    if (!data) return;
    if (data.files[0]) {
      void this.upload(data.files[0]);
      return;
    }
    const id = data.getData('application/x-faunapoolen-asset');
    const garden = GARDENS.find((g) => g.id === id);
    if (garden) {
      this.chooseBackground(garden.id);
      return;
    }
    if (this.kinds.includes(id as ItemKind)) {
      const r = this.stage().nativeElement.getBoundingClientRect(),
        x = clamp(((e.clientX - r.left) / r.width) * 100, 0, 100),
        y = clamp(((e.clientY - r.top) / r.height) * 100, 0, 100);
      const pool = id === 'pool' ? this.scene().layers.find((l) => l.kind === 'pool') : undefined;
      if (pool) {
        this.select(pool.id);
        this.updateLayer({ x, y });
      } else this.add(id as ItemKind, x, y);
    }
  }
  private transformed(layer: Layer, patch: Partial<Layer>) {
    const next = { ...layer, ...patch };
    next.width = clamp(next.width, 2, 140);
    next.x = clamp(next.x, 0, 100);
    next.y = clamp(next.y, 0, 100);
    next.angle = Math.round(((((next.angle + 540) % 360) + 360) % 360) - 180);
    return next;
  }
  protected updateLayer(patch: Partial<Layer>) {
    const l = this.layer();
    if (!l) return;
    this.change({
      ...this.scene(),
      layers: this.scene().layers.map((item) => (item === l ? this.transformed(l, patch) : item)),
    });
  }
  protected resize(value: number | undefined) {
    const l = this.layer();
    if (l && value !== undefined) this.updateLayer({ width: (value * ITEMS[l.kind].width) / 100 });
  }
  protected minScale(l: Layer) {
    return Math.ceil(200 / ITEMS[l.kind].width);
  }
  protected scale(l: Layer) {
    return Math.round((l.width * 100) / ITEMS[l.kind].width);
  }
  protected readonly formatPercent = (value: number) => Math.round(value) + '%';
  protected resetCrop() {
    this.setBackground({ ...this.scene().background, zoom: 100, x: 50, y: 50 });
  }
  protected zoom(value: number) {
    this.change({ ...this.scene(), background: crop({ ...this.scene().background, zoom: value }) });
  }
  protected remove() {
    const l = this.layer();
    if (!l) return;
    this.change({ ...this.scene(), layers: this.scene().layers.filter((it) => it !== l) });
    this.clear();
  }
  protected order(direction: number) {
    const a = [...this.scene().layers];
    const from = a.findIndex((it) => it.id === this.selected()),
      to = from + direction;
    if (from < 0 || to < 0 || to >= a.length) return;
    [a[from], a[to]] = [a[to], a[from]];
    this.change({ ...this.scene(), layers: a });
  }
  protected pointerStart(e: PointerEvent, id: string, mode: Mode = 'move') {
    if (e.button !== 0 || !e.isPrimary || this.original()) return;
    e.stopPropagation();
    e.preventDefault();
    this.select(id);
    const stage = this.stage().nativeElement;
    stage.focus({ preventScroll: true });
    stage.setPointerCapture(e.pointerId);
    const rect = stage.getBoundingClientRect(),
      target = this.layer() ?? this.scene().background;
    this.gesture = {
      id,
      mode,
      pointer: e.pointerId,
      before: this.scene(),
      rect,
      x: e.clientX,
      y: e.clientY,
      cx: rect.left + (rect.width * target.x) / 100,
      cy: rect.top + (rect.height * target.y) / 100,
    };
  }
  protected pointerMove(e: PointerEvent) {
    const g = this.gesture;
    if (!g || g.pointer !== e.pointerId) return;
    const dx = e.clientX - g.x,
      dy = e.clientY - g.y;
    if (!dx && !dy && this.scene() === g.before) return;
    const ox = (100 * dx) / g.rect.width,
      oy = (100 * dy) / g.rect.height;
    const vx = g.x - g.cx,
      vy = g.y - g.cy;
    const ratio = 1 + (dx * vx + dy * vy) / Math.max(1, vx * vx + vy * vy);
    if (g.id === 'background') {
      const b = g.before.background;
      this.scene.set({
        ...g.before,
        background: crop({
          ...b,
          ...(g.mode === 'size' ? { zoom: b.zoom * ratio } : { x: b.x + ox, y: b.y + oy }),
        }),
      });
      return;
    }
    const original = g.before.layers.find((l) => l.id === g.id)!;
    let patch: Partial<Layer>;
    if (g.mode === 'rotate') {
      const degrees =
        ((Math.atan2(e.clientY - g.cy, e.clientX - g.cx) - Math.atan2(vy, vx)) * 180) / Math.PI +
        original.angle;
      patch = { angle: e.shiftKey ? Math.round(degrees / 15) * 15 : degrees };
    } else if (g.mode === 'size') {
      // Resize about the opposite corner so the edge the visitor placed stays put.
      const factor = clamp(original.width * (1 + (ratio - 1) / 2), 2, 140) / original.width;
      patch = {
        width: original.width * factor,
        x: original.x + (((factor - 1) * vx) / g.rect.width) * 100,
        y: original.y + (((factor - 1) * vy) / g.rect.height) * 100,
      };
    } else {
      let x = original.x + ox,
        y = original.y + oy;
      this.guideX.set((Math.abs(x - 50) * g.rect.width) / 100 < 4);
      this.guideY.set((Math.abs(y - 50) * g.rect.height) / 100 < 4);
      if (this.guideX()) x = 50;
      if (this.guideY()) y = 50;
      patch = { x, y };
    }
    this.scene.set({
      ...g.before,
      layers: g.before.layers.map((l) => (l === original ? this.transformed(l, patch) : l)),
    });
  }
  protected pointerEnd(e: PointerEvent, cancel = false) {
    const g = this.gesture;
    if (!g || g.pointer !== e.pointerId) return;
    this.gesture = undefined;
    this.guideX.set(false);
    this.guideY.set(false);
    if (cancel) this.scene.set(g.before);
    else if (this.scene() !== g.before) this.record(g.before);
  }
  @HostListener('document:keydown', ['$event']) protected key(e: KeyboardEvent) {
    if (
      this.dialog() ||
      this.gesture ||
      (e.target instanceof HTMLElement &&
        (e.target.matches('input,textarea,select') || e.target.isContentEditable))
    )
      return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      this.history(!e.shiftKey);
      return;
    }
    if (e.key === 'Escape') {
      this.clear();
      return;
    }
    if (this.original() || !this.selected()) return;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'd') {
      e.preventDefault();
      this.duplicate();
      return;
    }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (this.layer()) {
        e.preventDefault();
        this.remove();
      }
      return;
    }
    const dir: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    };
    if (
      !dir[e.key] ||
      !(e.target instanceof HTMLElement && this.stage().nativeElement.contains(e.target))
    )
      return;
    e.preventDefault();
    const step = e.shiftKey ? 2 : 0.25;
    const [x, y] = dir[e.key],
      l = this.layer(),
      b = this.scene().background;
    if (l) this.updateLayer({ x: l.x + x * step, y: l.y + y * step });
    else
      this.change({
        ...this.scene(),
        background: crop({ ...b, x: b.x + x * step, y: b.y + y * step }),
      });
  }
  protected async download() {
    if (this.busy()) return;
    this.busy.set(true);
    this.message.set('');
    try {
      await exportGarden(this.scene());
    } catch {
      this.message.set('The image couldn’t be exported. Try again.');
    } finally {
      this.busy.set(false);
    }
  }
}
