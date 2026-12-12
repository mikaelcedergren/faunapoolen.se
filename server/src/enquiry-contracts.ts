import type { PublicLanguage } from './public-routes.js';
export const STUDIO_FORM_VERSION = 'design-studio-v1';
export interface EnquiryInput {
  requestId: string;
  language: PublicLanguage;
  name: string;
  email: string;
  phone: string;
  location: string;
  contactPeriod: '' | 'morning' | 'afternoon' | 'evening';
  notes: string;
  service: 'pool' | 'pond' | 'stream' | 'unsure';
  packageId: 'glade' | 'summer' | 'horizon' | 'unsure';
  siteId: 'open' | 'limited' | 'complex' | 'unsure';
  sizeId: 'included' | 'larger' | 'expansive';
  featureIds: string[];
  annualCare: boolean;
}
/** A form owns its validation. Persistence only requires email and bounded, versioned fields. */
export interface EnquiryField {
  id: string;
  label: string;
  value: string;
}
export interface EnquirySubmission {
  requestId: string;
  email: string;
  name?: string;
  language?: PublicLanguage;
  formVersion: string;
  fields: EnquiryField[];
}
