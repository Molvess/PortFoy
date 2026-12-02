import type { PersonChannel, PortfolioContent, SiteSettings, SocialLink } from '../types';

// Public reads always use the anonymous role; admin auth stays in its lazy route.
async function read(table: string, query = 'select=*&limit=1000') {
  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
  });
  if (!response.ok) throw new Error('İçerik yüklenemedi.');
  return response.json() as Promise<{ id: string; data: Record<string, unknown>; created_at?: string; updated_at?: string }[]>;
}
function unwrap<T>(rows: Awaited<ReturnType<typeof read>>): T[] {
  return rows.map(row => ({ ...row.data, $id: row.id, $createdAt: row.created_at, $updatedAt: row.updated_at }))
    .sort((a, b) => Number((a as Record<string, unknown>).displayOrder || 0) - Number((b as Record<string, unknown>).displayOrder || 0)) as T[];
}
export const defaultSiteSettings: SiteSettings = { brandName: 'Molvess', contactTitle: 'Bir Projen mi var? Konuşalım.', contactDescription: 'Video düzenleme, yazılım geliştirme ya da iş birliği için benimle iletişime geçebilirsin.', contactEmail: '', footerText: 'Tüm hakları saklıdır.' };
export async function listPublicPortfolio() {
  const [contents, people] = await Promise.all([read('portfolio_contents'), read('portfolio_people')]);
  return { contents: unwrap<PortfolioContent>(contents), people: unwrap<PersonChannel>(people) };
}
export async function getSiteSettings() {
  const rows = await read('site_settings', 'select=data&id=eq.site-settings');
  return { ...defaultSiteSettings, ...rows[0]?.data } as SiteSettings;
}
export async function listSocialLinks() { return unwrap<SocialLink>(await read('social_links')); }
