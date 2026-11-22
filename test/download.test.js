import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import download from '../api/download.js';

const releases = 'https://github.com/mustfavfx/Anarchy-ai-releases/releases';

test('the old installer URL redirects to the download endpoint', () => {
  const oldPath = '/Anarchy_AI_Setup.exe';
  const config = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

  assert.deepEqual(config.redirects.find(({ source }) => source === oldPath), {
    source: oldPath,
    destination: '/api/download',
    permanent: false,
  });
  assert.equal(existsSync(new URL(`../public${oldPath}`, import.meta.url)), false);
});

test('download selects the Windows setup from the latest manifest', async (t) => {
  const installer = `${releases}/download/v0.4.10/Anarchy.AI_0.4.10_x64-setup.exe`;
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({
    platforms: {
      'windows-x86_64': { url: `${releases}/download/v0.4.10/installer.msi` },
      'windows-x86_64-nsis': { url: installer },
    },
  }));
  const response = stubResponse(t);

  await download({}, response);

  assert.equal(fetch.mock.calls[0].arguments[0], `${releases}/latest/download/latest.json`);
  assert.deepEqual(response.redirect.mock.calls[0].arguments, [302, installer]);
});

test('download falls back to the release page when GitHub is unavailable', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  const response = stubResponse(t);

  await download({}, response);

  assert.deepEqual(response.redirect.mock.calls[0].arguments, [302, `${releases}/latest`]);
});

test('download rejects an installer URL outside the official repository', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    platforms: { 'windows-x86_64-nsis': { url: 'https://example.com/app-setup.exe' } },
  }));
  const response = stubResponse(t);

  await download({}, response);

  assert.deepEqual(response.redirect.mock.calls[0].arguments, [302, `${releases}/latest`]);
});

function stubResponse(t) {
  return {
    setHeader: (name, value) => assert.deepEqual([name, value], ['Cache-Control', 'no-store']),
    redirect: t.mock.fn(),
  };
}
