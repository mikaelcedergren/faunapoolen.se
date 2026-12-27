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

export function photoCandidates(
  directory: string,
  photo: Photograph,
  portrait = false,
  images?: ReadonlyMap<string, string>,
) {
  const widths = portrait ? photo.portraitWidths : photo.widths;
  if (!widths?.length) return null;
  const source = (suffix = '') => {
    const file = photoFile(photo, suffix);
    return images?.get(file) ?? directory + file;
  };
  const candidates = widths.map((width) => {
    const suffix = (portrait ? '-portrait-' : '-') + width;
    return source(suffix) + ' ' + width + 'w';
  });
  if (!portrait) candidates.push(source() + ' ' + photo.width + 'w');
  return candidates.join(', ');
}

interface Subsection {
  heading: string;
  text: string;
}
interface Story {
  parts?: Subsection[];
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
  vision?: string;
  lifestyle?: { heading: string; parts: Subsection[] };
  before?: Photograph;
  design: Gallery & { plan?: Photograph; technicalPlan?: Photograph; note?: string };
  planting?: Gallery & { listTitle?: string; groups: { name: string; plants: string[] }[] };
  materials?: Gallery;
  water?: Story & { photo: Photograph };
  scope?: {
    visible: boolean;
    heading?: string;
    introduction?: string;
    parts?: Subsection[];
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
    ...(scope.parts ?? []).map((part) => ({ heading: part.heading, detail: part.text })),
    { heading: 'Included', detail: scope.included?.trim() },
    { heading: 'Quoted separately', detail: scope.separate?.trim() },
    { heading: 'Still to decide', detail: scope.undecided?.trim() },
  ].filter((group) => group.detail);
}

export function hasScope(scope: Proposal['scope']) {
  return !!(scope?.visible && (scope.introduction?.trim() || scopeSummary(scope).length));
}

export function chapters(project: Proposal) {
  return [
    { id: 'start', label: 'Overview' },
    { id: 'design', label: 'Design' },
    ...(project.design.technicalPlan ? [{ id: 'project-plan', label: 'Project plans' }] : []),
    ...(project.planting ? [{ id: 'planting', label: project.planting.label || 'Planting' }] : []),
    ...(project.materials
      ? [{ id: 'materials', label: project.materials.label || 'Materials' }]
      : []),
    ...(project.water ? [{ id: 'water', label: project.water.label || 'Water' }] : []),
    ...(hasScope(project.scope)
      ? [{ id: 'scope', label: project.scope?.heading ? 'Scope' : 'What’s included?' }]
      : []),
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

// Keep captions with their row. Plant galleries use narrower plates, avoiding
// a single trailing photo. Other odd galleries open with a full-width image.
export function photoRows(photos: Photograph[], columns: 2 | 3 = 2) {
  const rows: Photograph[][] = [];
  for (let i = 0; i < photos.length;) {
    const remaining = photos.length - i;
    const count = columns === 3 ? (remaining === 4 ? 2 : 3) : remaining % 2 ? 1 : 2;
    rows.push(photos.slice(i, i + count));
    i += count;
  }
  return rows;
}
