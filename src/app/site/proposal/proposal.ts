export interface Photograph {
  file: string;
  focus?: string;
  format?: 'webp' | 'avif';
  widths?: number[];
  portraitWidths?: number[];
  width: number;
  height: number;
  description: string;
  caption?: string;
  detail?: string;
  // Paper margin for illustrations whose original artwork sits off-centre.
  mount?: { leftPercent: number; paper: string };
}

export function photoFile(photo: Photograph, suffix = '') {
  return photo.file + suffix + '.' + (photo.format ?? 'webp');
}

export function photoCandidates(directory: string, photo: Photograph, portrait = false) {
  const widths = portrait ? photo.portraitWidths : photo.widths;
  if (!widths?.length) return null;
  const candidates = widths.map((width) => {
    const suffix = (portrait ? '-portrait-' : '-') + width;
    return directory + photoFile(photo, suffix) + ' ' + width + 'w';
  });
  if (!portrait) candidates.push(directory + photoFile(photo) + ' ' + photo.width + 'w');
  return candidates.join(', ');
}

interface Story {
  label?: string;
  heading: string;
  paragraphs: string[];
}

interface Gallery extends Story {
  photos: Photograph[];
}

export interface Proposal {
  downloadable?: boolean;
  cover: Photograph;
  atmosphere?: Photograph;
  heading: string;
  dedication: string;
  introduction: Story;
  before?: Photograph;
  design: Gallery & { plan?: Photograph; note?: string };
  planting?: Gallery & { listTitle?: string; groups: { name: string; plants: string[] }[] };
  materials?: Gallery;
  water?: Story & { photo: Photograph };
  scope?: {
    visible: boolean;
    included?: string;
    separate?: string;
    undecided?: string;
  };
  investment: {
    currency?: string;
    items: { name: string; detail: string; price: number }[];
    terms: string;
  };
  next: Story;
  contact: { name: string; shortName: string; role: string; photo: string };
}

export function scopeSummary(scope: Proposal['scope']) {
  if (!scope?.visible) return [];
  return [
    { heading: 'Included', detail: scope.included?.trim() },
    { heading: 'Quoted separately', detail: scope.separate?.trim() },
    { heading: 'Still to decide', detail: scope.undecided?.trim() },
  ].filter((group) => group.detail);
}

export function chapters(project: Proposal) {
  return [
    { id: 'start', label: 'Overview' },
    { id: 'design', label: 'Design' },
    ...(project.planting ? [{ id: 'planting', label: project.planting.label || 'Planting' }] : []),
    ...(project.materials
      ? [{ id: 'materials', label: project.materials.label || 'Materials' }]
      : []),
    ...(project.water ? [{ id: 'water', label: project.water.label || 'Water' }] : []),
    ...(scopeSummary(project.scope).length ? [{ id: 'scope', label: 'What’s included?' }] : []),
    { id: 'investment', label: 'Investment' },
    { id: 'next', label: 'Next steps' },
  ];
}

export function quotation(investment: Proposal['investment']) {
  const format = new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: investment.currency ?? 'SEK',
    currencyDisplay: 'code',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  const total = investment.items.reduce((sum, item) => sum + Math.round(item.price * 100), 0);
  return {
    items: investment.items.map((item) => ({ ...item, amount: format.format(item.price) })),
    total: format.format(total / 100),
  };
}

// Keep each pair and its captions together across page breaks. For an odd
// gallery, give the opening photograph the full width of the paper.
export function photoRows(photos: Photograph[]) {
  const rows: Photograph[][] = [];
  for (let i = 0; i < photos.length;) {
    const count = i === 0 && photos.length % 2 ? 1 : 2;
    rows.push(photos.slice(i, i + count));
    i += count;
  }
  return rows;
}
