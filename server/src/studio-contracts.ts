export const STUDIO_ASSETS = '/assets/images/faunapoolen/design';
export const STUDIO_LOGO = '/assets/images/faunapoolen/faunapoolen-logo-square.png';
export const GARDENS = [
  { id: 'orchard', name: 'Orchard', src: STUDIO_ASSETS + '/orchard.webp' },
  { id: 'courtyard', name: 'Walled garden', src: STUDIO_ASSETS + '/courtyard.webp' },
  { id: 'woodland', name: 'Woodland', src: STUDIO_ASSETS + '/woodland.webp' },
] as const;
export const ITEMS = {
  pool: { name: 'Nature pool', src: STUDIO_ASSETS + '/pool.webp', width: 58 },
  fountain: { name: 'Stone fountain', src: STUDIO_ASSETS + '/fountain.webp', width: 10 },
  border: { name: 'Shoreline planting', src: STUDIO_ASSETS + '/border.webp', width: 28 },
  stones: { name: 'Stepping stones', src: STUDIO_ASSETS + '/stones.webp', width: 25 },
  deck: { name: 'Oak deck', src: STUDIO_ASSETS + '/deck.webp', width: 35 },
  planting: { name: 'Sedge planting', src: STUDIO_ASSETS + '/planting.webp', width: 16 },
} as const;
export type ItemKind = keyof typeof ITEMS;
export type GardenId = (typeof GARDENS)[number]['id'];
export interface Layer {
  id: string;
  kind: ItemKind;
  x: number;
  y: number;
  width: number;
  angle: number;
  view?: Viewpoint;
  instance?: number;
}
export interface Background {
  id: GardenId | 'blank' | 'upload';
  photo?: string;
  aspect: number;
  zoom: number;
  x: number;
  y: number;
}
export interface Scene {
  background: Background;
  layers: Layer[];
}
export const MAX_LAYERS = 24;
export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
export function makeBackground(id: Background['id']): Background {
  return { id, aspect: 1.5, x: 50, y: 50, zoom: 100 };
}
export function initialScene(): Scene {
  return {
    background: makeBackground('orchard'),
    layers: [{ id: 'pool', kind: 'pool', x: 51, y: 68, width: 58, angle: 0 }],
  };
}
export function backgroundSource(bg: Background) {
  return GARDENS.find((g) => g.id === bg.id)?.src ?? bg.photo;
}
export function backgroundName(bg: Background) {
  return (
    GARDENS.find((g) => g.id === bg.id)?.name ?? (bg.id === 'blank' ? 'Blank canvas' : 'Your photo')
  );
}
export function backgroundSize(bg: Background) {
  const width = Math.max(1, bg.aspect / 1.5) * bg.zoom;
  return { width, height: (width * 1.5) / bg.aspect };
}
export function crop(bg: Background): Background {
  const next = { ...bg, zoom: clamp(bg.zoom, 100, 300) };
  const { width, height } = backgroundSize(next);
  next.x = clamp(bg.x, 100 - width / 2, width / 2);
  next.y = clamp(bg.y, 100 - height / 2, height / 2);
  return next;
}

export type Viewpoint = 'front' | 'left' | 'right';
export const isUpright = (kind: ItemKind) => kind === 'planting' || kind === 'fountain';
export function layerImage(l: Layer) {
  return isUpright(l.kind) && l.view && l.view !== 'front'
    ? STUDIO_ASSETS + '/' + l.kind + '-' + l.view + '.webp'
    : ITEMS[l.kind].src;
}
export function selectedExtras(scene: Scene): string[] {
  return [
    ...new Set(
      scene.layers.flatMap((l) =>
        l.kind === 'pool'
          ? []
          : [
              l.kind === 'planting' || l.kind === 'border'
                ? 'Additional planting'
                : ITEMS[l.kind].name,
            ],
      ),
    ),
  ];
}
export const MAX_SCENE_BYTES = 2_400_000;
export function isScene(value: unknown): value is Scene {
  if (!value || typeof value !== 'object') return false;
  const scene = value as Scene,
    b = scene.background;
  if (
    !b ||
    !Number.isFinite(b.aspect) ||
    b.aspect <= 0 ||
    b.aspect > 100 ||
    ![b.zoom, b.x, b.y].every(Number.isFinite) ||
    b.zoom < 100 ||
    b.zoom > 300
  )
    return false;
  if (b.id === 'upload') {
    if (
      typeof b.photo !== 'string' ||
      b.photo.length > MAX_SCENE_BYTES ||
      !/^data:image\/jpeg;base64,\/9j\/[a-z\d+/]+=*$/i.test(b.photo)
    )
      return false;
  } else if (b.photo !== undefined || !(b.id === 'blank' || GARDENS.some((g) => g.id === b.id)))
    return false;
  return (
    Array.isArray(scene.layers) &&
    scene.layers.length <= MAX_LAYERS &&
    scene.layers.every(
      (l) =>
        l &&
        typeof l.id === 'string' &&
        /^[a-zA-Z0-9-]{1,64}$/.test(l.id) &&
        Object.hasOwn(ITEMS, l.kind) &&
        [l.x, l.y, l.width, l.angle].every(Number.isFinite) &&
        l.width >= 2 &&
        l.width <= 150 &&
        l.x >= 0 &&
        l.x <= 100 &&
        l.y >= 0 &&
        l.y <= 100 &&
        Math.abs(l.angle) <= 180 &&
        (l.instance === undefined || (Number.isSafeInteger(l.instance) && l.instance > 0)) &&
        (l.view === undefined || ['front', 'left', 'right'].includes(l.view)),
    ) &&
    new Set(scene.layers.map((l) => l.id)).size === scene.layers.length &&
    scene.layers.filter((l) => l.kind === 'pool').length <= 1
  );
}
export function estimateText(scene: Scene, price?: number): string {
  if (!scene.layers.some((l) => l.kind === 'pool')) return 'No pool selected.';
  return price === undefined
    ? 'Estimate temporarily unavailable.'
    : `Pool installation from ${price.toLocaleString('en-GB')} SEK, excluding VAT and shipping.`;
}
export interface StudioEmail {
  recipient: string;
  subject: string;
  message: string;
  link: string;
  thumbnail?: string;
  estimate?: string;
  extras?: string[];
}
export interface StudioReceipt {
  revision: number;
  preview?: StudioEmail;
}
