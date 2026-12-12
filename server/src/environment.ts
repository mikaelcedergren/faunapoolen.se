import { realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  localBindHost,
  resolveExecutionPolicy,
  type ExecutionPolicy,
  nodeEnvironmentValue,
  portEnvironmentValue,
  releaseValidationEnvironmentValue,
  type Environment,
} from '@mikaelcedergren/cx-framework/server/configuration';
import { normalizeHttpOrigin } from '@mikaelcedergren/cx-framework/server/origin';
import { FAUNAPOOLEN_PUBLIC_ORIGIN, FAUNAPOOLEN_WWW_ORIGIN } from './constants.js';

export const FAUNAPOOLEN_MANIFEST_FILE = fileURLToPath(
  new URL('../../cx-product.json', import.meta.url),
);
export const FAUNAPOOLEN_ARTIFACT_ROOT = path.dirname(FAUNAPOOLEN_MANIFEST_FILE);

interface FaunapoolenBaseEnvironment {
  readonly execution: ExecutionPolicy;
  readonly appOrigin: string;
  readonly isProduction: boolean;
  readonly nodeEnvironment: 'development' | 'production' | 'test';
  readonly operationalRoot: string;
  readonly releaseValidation: boolean;
}

export interface FaunapoolenEnvironment extends FaunapoolenBaseEnvironment {
  readonly browserDirectory: string;
  readonly browserDirectoryOverride: string | undefined;
  readonly host: string;
  readonly mutationOrigins: readonly string[];
  readonly port: number;
}

export function resolveFaunapoolenOperationalRoot(environment: Environment): string {
  nodeEnvironmentValue(environment);
  const validation = releaseValidationEnvironmentValue(environment);
  const override = environment['CX_RUNTIME_ROOT'];
  if (override !== undefined && !validation) {
    throw new Error('CX_RUNTIME_ROOT is reserved for CX_RELEASE_VALIDATION=1.');
  }
  if (validation && override === undefined) {
    throw new Error('CX_RELEASE_VALIDATION=1 requires an absolute CX_RUNTIME_ROOT.');
  }
  if (override !== undefined && (!override || !path.isAbsolute(override))) {
    throw new Error('CX_RUNTIME_ROOT must be absolute during release validation.');
  }
  return realpathSync.native(path.resolve(override ?? process.cwd()));
}

export function loadFaunapoolenEnvironment(
  environment: Environment = process.env,
): FaunapoolenEnvironment {
  const nodeEnvironment = nodeEnvironmentValue(environment);
  const releaseValidation = releaseValidationEnvironmentValue(environment);
  const isProduction = nodeEnvironment === 'production';
  const execution = resolveExecutionPolicy(environment);

  const operationalRoot = resolveFaunapoolenOperationalRoot(environment);
  const port = portEnvironmentValue(environment, 'PORT', 3040);
  if (
    execution.scheduleOwner ||
    execution.executionScope !== (releaseValidation ? 'validation' : nodeEnvironment) ||
    execution.dataMode !== (releaseValidation || nodeEnvironment === 'test' ? 'isolated' : 'shared')
  )
    throw new Error('Invalid public web policy.');
  const expectedProductionOrigin = releaseValidation
    ? 'http://127.0.0.1'
    : FAUNAPOOLEN_PUBLIC_ORIGIN;
  const configuredOrigin = environment['APP_BASE_URL'];
  if (isProduction && configuredOrigin !== expectedProductionOrigin) {
    throw new Error(`APP_BASE_URL must be exactly ${expectedProductionOrigin} in production.`);
  }
  const appOrigin = normalizeHttpOrigin(
    configuredOrigin ?? `http://127.0.0.1:${String(port ?? 3040)}`,
  );
  const browserDirectory = path.join(operationalRoot, 'dist', 'browser');
  const browserDirectoryOverride = optionalExactValue(environment, 'SITE_BROWSER_DIR');
  if (browserDirectoryOverride !== undefined) {
    if (!path.isAbsolute(browserDirectoryOverride)) {
      throw new Error('SITE_BROWSER_DIR must be absolute when it is set.');
    }
    if (isProduction && !releaseValidation) {
      throw new Error(
        'SITE_BROWSER_DIR is available only to development, test, and release validation.',
      );
    }
    assertStrictlyContainedPath(operationalRoot, browserDirectoryOverride, 'SITE_BROWSER_DIR');
  }
  return Object.freeze({
    execution,
    appOrigin,
    isProduction,
    nodeEnvironment,
    operationalRoot,
    releaseValidation,
    browserDirectory,
    browserDirectoryOverride,
    host: localBindHost(environment),
    mutationOrigins: Object.freeze(
      isProduction && !releaseValidation
        ? [FAUNAPOOLEN_PUBLIC_ORIGIN, FAUNAPOOLEN_WWW_ORIGIN]
        : releaseValidation
          ? [appOrigin]
          : developmentLoopbackOrigins(appOrigin),
    ),
    port: port!,
  });
}

/**
 * Development and test bind to loopback, where `127.0.0.1` and `localhost` are one machine but two
 * browser origins. Both spellings are trusted so the owner's address-bar choice cannot turn a
 * local sign-in into an origin refusal. Production and release validation stay exact.
 */
function developmentLoopbackOrigins(appOrigin: string): readonly string[] {
  const url = new URL(appOrigin);
  if (url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') return [appOrigin];
  const sibling = new URL(appOrigin);
  sibling.hostname = url.hostname === '127.0.0.1' ? 'localhost' : '127.0.0.1';
  return [appOrigin, normalizeHttpOrigin(sibling.origin)];
}

function optionalExactValue(environment: Environment, name: string): string | undefined {
  const value = environment[name];
  if (value === undefined) return undefined;
  if (!value || value !== value.trim() || /[\u0000-\u001f\u007f]/.test(value)) {
    throw new Error(`${name} must be a non-empty exact value without control characters.`);
  }
  return value;
}

function assertStrictlyContainedPath(root: string, candidate: string, name: string): void {
  const relative = path.relative(path.resolve(root), path.resolve(candidate));
  if (
    !relative ||
    relative === '..' ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(`${name} must remain strictly inside the operational root.`);
  }
}
