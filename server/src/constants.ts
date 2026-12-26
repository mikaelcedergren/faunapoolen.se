import { PUBLIC_LANGUAGES } from './public-routes.js';
export const FAUNAPOOLEN_PRODUCT_ID = 'faunapoolen';

export const FAUNAPOOLEN_PUBLIC_ORIGIN = 'https://faunapoolen.se';
export const FAUNAPOOLEN_WWW_ORIGIN = 'https://www.faunapoolen.se';
export const ADMIN_API_PATH = '/api/admin';
export const ENQUIRY_REQUEST_BODY_LIMIT = '16kb';
export const PRIVATE_NOINDEX_PATHS = Object.freeze([
  '/proposal',
  '/_proposal',
  '/design',
  '/api/studio',
  ...PUBLIC_LANGUAGES.map((language) => `${language === 'sv' ? '' : '/' + language}/admin`),
  ADMIN_API_PATH,
]);
