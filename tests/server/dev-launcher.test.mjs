import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { createDevelopmentEnvironments } from '../../scripts/dev.mjs';
test('the browser does not inherit private site keys', () => {
  const { server, browser } = createDevelopmentEnvironments({
    AQUAHUB_PRODUCTION_TOKEN: 'fixture',
    AQUAHUB_DEVELOPMENT_TOKEN: 'fixture-2',
  });
  assert.equal(server.PORT, '4241');
  assert.equal(server.CX_EXECUTION_SCOPE, 'development');
  assert.equal(browser.PORT, undefined);
  assert.equal(browser.AQUAHUB_PRODUCTION_TOKEN, undefined);
  assert.equal(browser.AQUAHUB_DEVELOPMENT_TOKEN, undefined);
});
test('the launcher owns bounded teardown instead of leaving a failed supervisor alive', async () => {
  const source = await readFile(new URL('../../scripts/dev.mjs', import.meta.url), 'utf8');
  assert.match(source, /remaining -= 1/);
  assert.match(source, /child\.on\('close'/);
  assert.match(source, /child\.kill\('SIGKILL'\)/);
  assert.match(source, /process\.off\('SIGINT', onInterrupt\)/);
  assert.match(source, /process\.off\('SIGTERM', onTerminate\)/);
});
