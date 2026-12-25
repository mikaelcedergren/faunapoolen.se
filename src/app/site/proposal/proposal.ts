export interface Photograph {
  file: string;
  width: number;
  height: number;
  description: string;
  caption?: string;
  detail?: string;
}

interface Story {
  heading: string;
  paragraphs: string[];
}

interface Gallery extends Story {
  photos: Photograph[];
}

export interface Proposal {
  cover: Photograph;
  heading: string;
  dedication: string;
  introduction: Story;
  before?: Photograph;
  design: Gallery & { plan?: Photograph; note?: string };
  planting?: Gallery & { groups: { name: string; plants: string[] }[] };
  materials?: Gallery;
  water?: Story & { photo: Photograph };
  investment: {
    currency?: string;
    items: { name: string; detail: string; price: number }[];
    terms: string;
  };
  next: Story;
  contact: { name: string; shortName: string; role: string; photo: string };
}

export function chapters(project: Proposal) {
  return [
    { id: 'start', label: 'Overview' },
    { id: 'design', label: 'Design' },
    ...(project.planting ? [{ id: 'planting', label: 'Planting' }] : []),
    ...(project.materials ? [{ id: 'materials', label: 'Materials' }] : []),
    ...(project.water ? [{ id: 'water', label: 'Water' }] : []),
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
