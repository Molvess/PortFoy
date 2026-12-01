import { youtubeCanonicalUrl, youtubeThumbnail, youtubeVideoId } from './urls';
export type IntegrationAction = 'github-list' | 'github-sync' | 'youtube-inspect' | 'youtube-resolve-channel' | 'youtube-list-videos' | 'mega-check';
export interface ImportedCandidate { sourceId: string; title: string; description?: string; sourceUrl?: string; embedUrl?: string; thumbnailUrl?: string; repositoryUrl?: string; liveDemoUrl?: string; technologies?: string[]; tags?: string[]; updatedAt?: string; channelName?: string; metadataAvailable?: boolean; }

export async function runIntegration<T>(action: IntegrationAction, payload: Record<string, unknown> = {}): Promise<T> {
  if (action === 'github-list' || action === 'github-sync') {
    const username = String(payload.username || '').trim();
    if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username)) throw new Error('Geçerli bir GitHub kullanıcı adı yazın.');
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!response.ok) throw new Error(response.status === 403 ? 'GitHub istek limiti aşıldı.' : 'GitHub projeleri getirilemedi.');
    const repos = await response.json() as Array<Record<string, unknown>>;
    return repos.filter((repo) => !repo.fork).map((repo) => ({
      sourceId: String(repo.full_name || ''), title: String(repo.name || ''), description: String(repo.description || ''),
      sourceUrl: String(repo.html_url || ''), repositoryUrl: String(repo.html_url || ''),
      liveDemoUrl: String(repo.homepage || ''), thumbnailUrl: String((repo.owner as { avatar_url?: string } | null)?.avatar_url || ''),
      technologies: repo.language ? [String(repo.language)] : [], tags: Array.isArray(repo.topics) ? repo.topics : [],
      updatedAt: String(repo.updated_at || ''),
    })) as T;
  }
  if (action === 'youtube-inspect') {
    const url = String(payload.url || '');
    const id = youtubeVideoId(url);
    if (!id) throw new Error('Geçerli bir YouTube video bağlantısı kullanın.');
    const canonical = youtubeCanonicalUrl(url)!;
    const result: ImportedCandidate = { sourceId: id, title: '', description: '', sourceUrl: canonical, embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0`, thumbnailUrl: youtubeThumbnail(url), metadataAvailable: false };
    try {
      const response = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(canonical)}&format=json`);
      if (response.ok) {
        const data = await response.json() as { title?: string; author_name?: string; thumbnail_url?: string };
        result.title = data.title || '';
        result.channelName = data.author_name || '';
        result.thumbnailUrl = data.thumbnail_url || result.thumbnailUrl;
        result.metadataAvailable = true;
      }
    } catch { /* URL ve kapak yine kullanılabilir. */ }
    return result as T;
  }
  throw new Error('Bu entegrasyon henüz yapılandırılmadı.');
}
