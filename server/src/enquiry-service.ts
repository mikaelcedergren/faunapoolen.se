import { PUBLIC_LANGUAGES } from './public-routes.js';
import { HttpError } from '@mikaelcedergren/cx-framework/server/errors';
import type { EnquiryInput, EnquiryField, EnquirySubmission } from './enquiry-contracts.js';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function fail(code: string, message: string, status = 400): never {
  throw new HttpError({ code, message, status });
}
function object(value: unknown, keys: readonly string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    fail('invalid_enquiry', 'Expected an enquiry object.');
  const record = value as Record<string, unknown>;
  if (Object.keys(record).sort().join(',') !== [...keys].sort().join(','))
    fail('invalid_enquiry', 'The enquiry fields are incomplete or unsupported.');
  return record;
}
function text(value: unknown, min: number, max: number): string {
  if (
    typeof value !== 'string' ||
    value.trim().length < min ||
    value.length > max ||
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)
  )
    fail('invalid_enquiry', 'An enquiry field is invalid or too long.');
  return value.trim();
}
function choice<const T extends readonly string[]>(value: unknown, choices: T): T[number] {
  if (typeof value !== 'string' || !choices.includes(value))
    fail('invalid_enquiry', 'An enquiry choice is invalid.');
  return value as T[number];
}
export function parseEnquiry(value: unknown): EnquiryInput {
  const r = object(value, [
    'requestId',
    'language',
    'name',
    'email',
    'phone',
    'location',
    'contactPeriod',
    'notes',
    'service',
    'packageId',
    'siteId',
    'sizeId',
    'featureIds',
    'annualCare',
  ]);
  const requestId = text(r['requestId'], 36, 36).toLowerCase();
  if (!UUID.test(requestId)) fail('invalid_enquiry', 'The enquiry reference is invalid.');
  const email = text(r['email'], 3, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fail('invalid_enquiry', 'Enter a valid email address.');
  const features = r['featureIds'];
  if (!Array.isArray(features) || features.length > 5 || new Set(features).size !== features.length)
    fail('invalid_enquiry', 'The enquiry additions are invalid.');
  if (typeof r['annualCare'] !== 'boolean')
    fail('invalid_enquiry', 'The maintenance choice is invalid.');
  return {
    requestId,
    email,
    language: choice(r['language'], PUBLIC_LANGUAGES),
    name: text(r['name'], 1, 120),
    phone: text(r['phone'], 0, 60),
    location: text(r['location'], 1, 160),
    notes: text(r['notes'], 0, 4000),
    contactPeriod: choice(r['contactPeriod'], ['', 'morning', 'afternoon', 'evening']),
    service: choice(r['service'], ['pool', 'pond', 'stream', 'unsure']),
    packageId: choice(r['packageId'], ['glade', 'summer', 'horizon', 'unsure']),
    siteId: choice(r['siteId'], ['open', 'limited', 'complex', 'unsure']),
    sizeId: choice(r['sizeId'], ['included', 'larger', 'expansive']),
    featureIds: features
      .map((v) => choice(v, ['stream', 'deck', 'stone', 'lighting', 'heating']))
      .sort(),
    annualCare: r['annualCare'],
  };
}
const LEGACY_LABELS: Record<string, string> = {
  phone: 'Phone',
  location: 'Town or postcode',
  notes: 'Message',
  contactPeriod: 'Contact time',
  service: 'Project',
  packageId: 'Package',
  siteId: 'Site access',
  sizeId: 'Swim area',
  featureIds: 'Additions',
  annualCare: 'Annual maintenance',
};
const CHOICES: Record<string, string> = {
  pool: 'Nature pool',
  pond: 'Pond',
  stream: 'Stream or waterfall',
  unsure: 'Not sure yet',
  glade: 'The glade',
  summer: 'Summer days',
  horizon: 'The horizon',
  open: 'Open access',
  limited: 'Constrained access',
  complex: 'Rock or major level changes',
  included: 'Within the package range',
  larger: 'Larger',
  expansive: 'Extra large',
  deck: 'Deck',
  stone: 'Natural stone',
  lighting: 'Lighting',
  heating: 'Heating',
  morning: 'Weekdays 08:00–12:00',
  afternoon: 'Weekdays 12:00–17:00',
  evening: 'Weekdays 17:00–20:00',
};
function legacyFields(input: EnquiryInput): EnquiryField[] {
  return Object.entries(LEGACY_LABELS)
    .map(([id, label]) => {
      const value = input[id as keyof EnquiryInput];
      return {
        id,
        label,
        value: Array.isArray(value)
          ? value.map((v) => CHOICES[v] ?? v).join(', ')
          : typeof value === 'boolean'
            ? value
              ? 'Requested'
              : 'Not requested'
            : (CHOICES[String(value)] ?? String(value)),
      };
    })
    .filter((field) => field.value !== '');
}
export function submission(value: unknown): Required<EnquirySubmission> {
  if (value && typeof value === 'object' && 'formVersion' in value) {
    const source = value as Record<string, unknown>;
    const r = object(source, [
      'requestId',
      'email',
      'formVersion',
      'fields',
      ...('name' in source ? ['name'] : []),
      ...('language' in source ? ['language'] : []),
    ]);
    const requestId = text(r['requestId'], 36, 36).toLowerCase();
    if (!UUID.test(requestId)) fail('invalid_enquiry', 'The enquiry reference is invalid.');
    const email = text(r['email'], 3, 254).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      fail('invalid_enquiry', 'Enter a valid email address.');
    const formVersion = text(r['formVersion'], 1, 80);
    if (!/^[a-z0-9][a-z0-9._-]*$/.test(formVersion))
      fail('invalid_enquiry', 'The form version is invalid.');
    if (!Array.isArray(r['fields']) || r['fields'].length > 30)
      fail('invalid_enquiry', 'Too many enquiry fields.');
    const fields = r['fields'].map((v): EnquiryField => {
      const f = object(v, ['id', 'label', 'value']);
      const id = text(f['id'], 1, 60);
      if (!/^[a-z][a-zA-Z0-9_-]*$/.test(id)) fail('invalid_enquiry', 'Invalid field identifier.');
      return { id, label: text(f['label'], 1, 120), value: text(f['value'], 0, 4000) };
    });
    if (new Set(fields.map((f) => f.id)).size !== fields.length)
      fail('invalid_enquiry', 'Duplicate enquiry fields.');
    return {
      requestId,
      email,
      name: text(r['name'] ?? '', 0, 120),
      language: choice(r['language'] ?? 'en', PUBLIC_LANGUAGES),
      formVersion,
      fields,
    };
  }
  const input = parseEnquiry(value);
  return {
    requestId: input.requestId,
    email: input.email,
    name: input.name,
    language: input.language,
    formVersion: 'legacy-v1',
    fields: legacyFields(input),
  };
}
