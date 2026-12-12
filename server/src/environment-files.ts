import path from 'node:path';

import { releaseValidationEnvironmentValue } from '@mikaelcedergren/cx-framework/server/configuration';
import {
  loadPrivateEnvironmentFile,
  privateEnvironmentFileStartupMode,
  UnsupportedPrivateEnvironmentKeyError,
} from '@mikaelcedergren/cx-framework/server/private-environment';

import { resolveFaunapoolenOperationalRoot } from './environment.js';

export function loadFaunapoolenEnvironmentFiles(environment: NodeJS.ProcessEnv = process.env) {
  if (releaseValidationEnvironmentValue(environment) || environment['NODE_ENV'] === 'test') return;
  const mode = privateEnvironmentFileStartupMode({
    bypassKey: 'FAUNAPOOLEN_LOAD_ENV_FILE',
    environment,
  });
  if (mode === 'skip') return;
  const operationalRoot = resolveFaunapoolenOperationalRoot(environment);
  try {
    loadPrivateEnvironmentFile({
      allowedKeys: new Set(['AQUAHUB_PRODUCTION_TOKEN', 'AQUAHUB_DEVELOPMENT_TOKEN']),
      environment,
      file: path.join(operationalRoot, '.env.web'),
      mode,
    });
  } catch (error) {
    if (error instanceof UnsupportedPrivateEnvironmentKeyError)
      throw new Error('Unexpected private web setting.');
    throw error;
  }
}
