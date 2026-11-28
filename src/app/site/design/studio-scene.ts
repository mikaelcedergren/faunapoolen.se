import {
  GARDENS,
  STUDIO_LOGO,
  clamp,
  crop,
  initialScene,
  makeBackground,
  backgroundSize,
  backgroundSource,
  layerImage,
  isScene,
  isUpright,
  type Scene,
  type Background,
} from '../../../../server/src/studio-contracts';
export * from '../../../../server/src/studio-contracts';
const DRAFT_KEY = 'faunapoolen.design.v2';
export function hasDraft() {
  return !!(
    localStorage.getItem(DRAFT_KEY) ||
    localStorage.getItem('faunapoolen.design.v1.garden') ||
    GARDENS.some((g) => localStorage.getItem('faunapoolen.design.v1.' + g.id))
  );
}
export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY);
  for (const id of ['garden', ...GARDENS.map((g) => g.id)])
    localStorage.removeItem('faunapoolen.design.v1.' + id);
}
export function saveScene(scene: Scene) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(scene));
}
export function readScene(): Scene {
  const raw = localStorage.getItem(DRAFT_KEY);
  if (!raw) {
    const scene = initialScene();
    const legacy = 'faunapoolen.design.v1.';
    const garden = GARDENS.find((g) => g.id === localStorage.getItem(legacy + 'garden'));
    if (garden) scene.background = makeBackground(garden.id);
    const placement = JSON.parse(localStorage.getItem(legacy + scene.background.id) ?? 'null');
    if (placement && [placement.x, placement.y, placement.width].every(Number.isFinite)) {
      Object.assign(scene.layers[0], {
        x: clamp(placement.x, 0, 100),
        y: clamp(placement.y, 0, 100),
        width: clamp(placement.width, 3, 150),
      });
    }
    return scene;
  }
  const scene = JSON.parse(raw) as Scene;
  if (!isScene(scene)) return initialScene();
  return {
    background: crop(scene.background),
    layers: scene.layers.map((l) => (isUpright(l.kind) ? { ...l, angle: 0 } : l)),
  };
}

async function loadImage(src: string) {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}
export async function importPhoto(file: File): Promise<Background> {
  if (
    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
    file.size > 20 * 1024 * 1024
  )
    throw new Error('Choose a JPG, PNG or WebP under 20 MB.');
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Photo unavailable');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    let photo = canvas.toDataURL('image/jpeg', 0.85);
    if (photo.length > 2300000) photo = canvas.toDataURL('image/jpeg', 0.64);
    if (
      photo.length > 2300000 ||
      canvas.width / canvas.height > 100 ||
      canvas.height / canvas.width > 100
    )
      throw Error('Unsupported photo dimensions');
    return {
      ...makeBackground('upload'),
      aspect: canvas.width / canvas.height,
      photo,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function renderScene(scene: Scene, width: number, branded = false) {
  const canvas = document.createElement('canvas');
  const height = Math.round(width / 1.5);
  const footer = branded ? 88 : 0;
  canvas.width = width;
  canvas.height = height + footer;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Image export unavailable');
  const bg = scene.background,
    src = backgroundSource(bg);
  const sources = new Set(scene.layers.map((l) => layerImage(l)));
  if (src) sources.add(src);
  if (branded) sources.add(STUDIO_LOGO);
  const images = new Map(
    await Promise.all([...sources].map(async (s) => [s, await loadImage(s)] as const)),
  );
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, width, height);
  if (src) {
    const size = backgroundSize(bg);
    ctx.drawImage(
      images.get(src)!,
      (width * (bg.x - size.width / 2)) / 100,
      (height * (bg.y - size.height / 2)) / 100,
      (width * size.width) / 100,
      (height * size.height) / 100,
    );
  }
  for (const layer of scene.layers) {
    const image = images.get(layerImage(layer))!;
    const w = (width * layer.width) / 100,
      h = (w * image.naturalHeight) / image.naturalWidth;
    ctx.save();
    ctx.translate((width * layer.x) / 100, (height * layer.y) / 100);
    ctx.rotate((layer.angle * Math.PI) / 180);
    ctx.drawImage(image, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
  if (branded) {
    const styles = getComputedStyle(document.documentElement);
    ctx.fillStyle = styles.getPropertyValue('--surface').trim();
    ctx.fillRect(0, height, width, footer);
    ctx.drawImage(images.get(STUDIO_LOGO)!, 24, height + 16, 56, 56);
    ctx.fillStyle = styles.getPropertyValue('--ink').trim();
    ctx.textBaseline = 'middle';
    ctx.font = '32px Literata, Georgia, serif';
    ctx.fillText('Faunapoolen', 96, height + footer / 2);
    ctx.textAlign = 'right';
    ctx.font = '24px Inter, sans-serif';
    ctx.fillText('faunapoolen.se', width - 30, height + footer / 2);
  }
  return canvas;
}
export async function exportGarden(scene: Scene) {
  const canvas = await renderScene(scene, 1536, true);
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/png'));
  if (!blob) throw new Error('Image export unavailable');
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'faunapoolen-' + scene.background.id + '.png';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
