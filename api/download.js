export default async function handler(req, res) {
  try {
    const ghRes = await fetch('https://api.github.com/repos/mustfavfx/Anarchy-ai-releases/releases/latest', {
      headers: {
        'User-Agent': 'Anarchy-Website-Downloader',
        'Accept': 'application/vnd.github.v3+json',
      },
      cache: 'no-store',
    });

    if (!ghRes.ok) {
      return res.redirect(302, 'https://github.com/mustfavfx/Anarchy-ai-releases/releases/latest');
    }

    const data = await ghRes.json();
    const asset = data.assets?.find((a) =>
      a.name && a.name.toLowerCase().endsWith('.exe') && a.name.toLowerCase().includes('setup')
    );

    if (asset && asset.browser_download_url) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
      return res.redirect(302, asset.browser_download_url);
    }

    return res.redirect(302, 'https://github.com/mustfavfx/Anarchy-ai-releases/releases/latest');
  } catch (error) {
    return res.redirect(302, 'https://github.com/mustfavfx/Anarchy-ai-releases/releases/latest');
  }
}
