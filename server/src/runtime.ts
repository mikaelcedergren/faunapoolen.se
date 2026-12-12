import { siteConnection } from './aquahub.js';
import type { Server } from 'node:http';
import { configureFaunapoolenLogging, log } from './logging.js';

import { listenHttpApplication } from '@mikaelcedergren/cx-framework/server/listen';
import { loadProductManifestFile } from '@mikaelcedergren/cx-framework/server/product-manifest';
import { assertServerProcessRole } from '@mikaelcedergren/cx-framework/server/process-role';
import {
  loadServerReleaseIdentity,
  type ServerReleaseIdentity,
} from '@mikaelcedergren/cx-framework/server/server-identity';
import {
  bindShutdownSignals,
  createGracefulShutdown,
  type GracefulShutdown,
} from '@mikaelcedergren/cx-framework/server/shutdown';
import { assertBrowserServingForStartup } from '@mikaelcedergren/cx-framework/server/static-files';

import { publicApplication } from './app.js';
import { createFaunapoolenBrowserServing } from './browser-serving.js';
import {
  FAUNAPOOLEN_ARTIFACT_ROOT,
  FAUNAPOOLEN_MANIFEST_FILE,
  loadFaunapoolenEnvironment,
  type FaunapoolenEnvironment,
} from './environment.js';
import { assertFaunapoolenProductManifest } from './product-contract.js';

const HTTP_SHUTDOWN_TIMEOUT_MS = 10_000;

export interface FaunapoolenRuntime {
  readonly environment: FaunapoolenEnvironment;
  readonly identity: ServerReleaseIdentity | undefined;
  readonly server: Server;
  readonly shutdown: GracefulShutdown;
}

export async function startFaunapoolenServer({
  entrypointUrl,
  environment: sourceEnvironment = process.env,
}: {
  readonly entrypointUrl: string | URL;
  readonly environment?: NodeJS.ProcessEnv;
}): Promise<FaunapoolenRuntime> {
  const environment = loadFaunapoolenEnvironment(sourceEnvironment);
  const { manifest } = loadProductManifestFile(FAUNAPOOLEN_MANIFEST_FILE);
  assertFaunapoolenProductManifest(manifest);

  const identity = loadServerReleaseIdentity({
    environment: sourceEnvironment,
    required: environment.isProduction || environment.releaseValidation,
  });
  configureFaunapoolenLogging('web', sourceEnvironment, identity?.releaseId);
  if (identity) {
    assertServerProcessRole({
      artifactRoot: FAUNAPOOLEN_ARTIFACT_ROOT,
      entrypointUrl,
      identity,
      role: { kind: 'web' },
    });
  }

  const configuredBrowserServing = createFaunapoolenBrowserServing(environment);
  assertBrowserServingForStartup({
    browserServing: configuredBrowserServing,
    environment: sourceEnvironment,
  });

  const hub = siteConnection(sourceEnvironment, environment.execution.executionScope);
  const app = publicApplication(environment, identity, configuredBrowserServing, hub);
  const server = await listenHttpApplication(app, {
    host: environment.host,
    port: environment.port,
  });
  const shutdown = createGracefulShutdown({ server, timeoutMs: HTTP_SHUTDOWN_TIMEOUT_MS });
  bindShutdownSignals({
    signals: process,
    shutdown,
    onError: () => {
      process.exitCode = 1;
    },
  });
  log.emit({ event: 'process.ready', level: 'info', category: 'operation', outcome: 'success' });
  return Object.freeze({ environment, identity, server, shutdown });
}
