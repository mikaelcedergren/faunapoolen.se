import type { ProductManifest } from '@mikaelcedergren/cx-framework/server/product-manifest';

import { FAUNAPOOLEN_PRODUCT_ID } from './constants.js';

export function assertFaunapoolenProductManifest(manifest: ProductManifest): void {
  const valid =
    manifest.id === FAUNAPOOLEN_PRODUCT_ID &&
    manifest.family === 'web' &&
    manifest.profile === 'hybrid-site' &&
    manifest.deployment === 'mac-mini' &&
    manifest.frontend.framework === 'angular' &&
    manifest.frontend.rendering === 'ssg' &&
    manifest.frontend.designSystem === 'cx-framework' &&
    manifest.frontend.visualSystem === 'framework' &&
    manifest.capabilities.authentication === 'none' &&
    manifest.capabilities.persistentData === 'none' &&
    manifest.capabilities.backgroundWork === 'none' &&
    manifest.capabilities.externalEffects.length === 0;

  if (!valid) {
    throw new Error('Faunapoolen runtime capabilities do not match cx-product.json.');
  }
}
