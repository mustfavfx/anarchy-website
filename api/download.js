const releases = 'https://github.com/mustfavfx/Anarchy-ai-releases/releases';

export default async function handler(_req, res) {
  res.setHeader('Cache-Control', 'no-store');

  try {
    const manifestResponse = await fetch(`${releases}/latest/download/latest.json`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });

    if (manifestResponse.ok) {
      const manifest = await manifestResponse.json();
      const installer = manifest?.platforms?.['windows-x86_64-nsis']?.url;
      if (
        typeof installer === 'string' &&
        installer.startsWith(`${releases}/download/`) &&
        installer.endsWith('-setup.exe')
      ) {
        return res.redirect(302, installer);
      }
    }
  } catch {
    // Keep the official release page available if the manifest cannot be fetched.
  }

  return res.redirect(302, `${releases}/latest`);
}
