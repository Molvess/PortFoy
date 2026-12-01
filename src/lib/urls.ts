const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const megaHosts = new Set(['mega.nz', 'www.mega.nz', 'mega.co.nz', 'www.mega.co.nz']);

export function safeExternalUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try { const url = new URL(value.trim()); return ['https:', 'http:'].includes(url.protocol) ? url.toString() : undefined; }
  catch { return undefined; }
}
export function youtubeVideoId(value?: string): string | undefined {
  const safe = safeExternalUrl(value); if (!safe) return undefined;
  const url = new URL(safe); const host = url.hostname.replace(/^www\./, '').toLowerCase(); let id = '';
  if (host === 'youtu.be') id = url.pathname.split('/').filter(Boolean)[0] || '';
  if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
    if (url.pathname === '/watch') id = url.searchParams.get('v') || '';
    else { const parts = url.pathname.split('/').filter(Boolean); if (['shorts', 'embed', 'live'].includes(parts[0])) id = parts[1] || ''; }
  }
  return YOUTUBE_ID.test(id) ? id : undefined;
}
export function youtubeCanonicalUrl(value?: string): string | undefined { const id = youtubeVideoId(value); return id ? `https://www.youtube.com/watch?v=${id}` : undefined; }
export function youtubeThumbnail(value?: string): string | undefined { const id = youtubeVideoId(value); return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined; }
export function safeEmbedUrl(value?: string): string | undefined { const id = youtubeVideoId(value); return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : undefined; }
export function safeMegaUrl(value?: string): string | undefined {
  const safe = safeExternalUrl(value); if (!safe) return undefined;
  const url = new URL(safe); const validPath = /^\/(file|folder|embed)\/[A-Za-z0-9_-]+\/?$/.test(url.pathname) && url.hash.length > 1;
  return url.protocol === 'https:' && megaHosts.has(url.hostname.toLowerCase()) && validPath ? url.toString() : undefined;
}
export function safeMegaEmbedUrl(value?: string): string | undefined {
  const safe = safeMegaUrl(value); if (!safe) return undefined;
  const url = new URL(safe); const match = url.pathname.match(/^\/(file|embed)\/([A-Za-z0-9_-]+)\/?$/);
  return match ? `https://mega.nz/embed/${match[2]}${url.hash}` : undefined;
}
