import { supabase } from './supabase';
import type { ContentInput, NavigationLink, PersonChannel, PortfolioContent, SiteSettings, SocialLink } from '../types';

type Row = { id: string; data: Record<string, unknown>; created_at?: string; updated_at?: string };
const unwrap = (row: Row) => ({ ...row.data, $id: row.id, $createdAt: row.created_at, $updatedAt: row.updated_at });
const sortOrder = <T extends { displayOrder: number }>(items: T[]) => items.sort((a, b) => a.displayOrder - b.displayOrder);
const load = async (table: string) => {
  const { data, error } = await supabase.from(table).select('*').limit(1000);
  if (error) throw error;
  return (data || []) as Row[];
};
const check = (error: { message: string } | null) => { if (error) throw error; };
export const slugify = (value: string) => value.toLocaleLowerCase('tr-TR').replace(/[^a-z0-9ğüşıöç]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90);
export const defaultSiteSettings: SiteSettings = { brandName: 'Molvess', contactTitle: 'Bir Projen mi var? Konuşalım.', contactDescription: 'Video düzenleme, yazılım geliştirme ya da iş birliği için benimle iletişime geçebilirsin.', contactEmail: '', footerText: 'Tüm hakları saklıdır.' };

export async function listPublicPortfolio() {
  const [contents, people] = await Promise.all([load('portfolio_contents'), load('portfolio_people')]);
  return {
    contents: sortOrder(contents.map((row) => unwrap(row) as unknown as PortfolioContent)),
    people: sortOrder(people.map((row) => unwrap(row) as unknown as PersonChannel)),
  };
}
export async function listPublicContents() { return (await listPublicPortfolio()).contents; }
export async function listAdminContents() { return sortOrder((await load('portfolio_contents')).map((row) => unwrap(row) as unknown as PortfolioContent)); }
export async function findDuplicate(value: Pick<ContentInput, 'sourceId' | 'sourceUrl' | 'repositoryUrl'>, ignoreId?: string) {
  const key = value.sourceId || value.repositoryUrl || value.sourceUrl;
  return key ? (await listAdminContents()).find((item) => item.$id !== ignoreId && [item.sourceId, item.repositoryUrl, item.sourceUrl].includes(key)) : undefined;
}
export async function saveContent(value: ContentInput, id?: string) {
  const duplicate = await findDuplicate(value, id);
  if (duplicate) throw new Error(`Bu kaynak zaten “${duplicate.title}” adıyla kayıtlı.`);
  const data = { ...value, slug: value.slug || slugify(value.title), publishedAt: value.isPublished ? value.publishedAt || new Date().toISOString() : '', archivedAt: value.archivedAt || '' };
  const result = id
    ? await supabase.from('portfolio_contents').update({ data, updated_at: new Date().toISOString() }).eq('id', id)
    : await supabase.from('portfolio_contents').insert({ data });
  check(result.error);
}
export async function deleteContent(id: string) { const { error } = await supabase.from('portfolio_contents').delete().eq('id', id); check(error); }
export async function updateContentOrder(items: PortfolioContent[]) {
  await Promise.all(items.map((item, index) => item.$id && saveContent({ ...item, displayOrder: index + 1 }, item.$id)));
}
export async function getSiteSettings() {
  const { data, error } = await supabase.from('site_settings').select('data').eq('id', 'site-settings').maybeSingle();
  if (error) throw error;
  return { ...defaultSiteSettings, ...(data?.data || {}) } as SiteSettings;
}
export async function saveSiteSettings(value: SiteSettings) {
  const { $id: _id, ...data } = value;
  void _id;
  const result = await supabase.from('site_settings').upsert({ id: 'site-settings', data, updated_at: new Date().toISOString() });
  check(result.error);
}
export async function listPeople() { return sortOrder((await load('portfolio_people')).map((row) => unwrap(row) as unknown as PersonChannel)); }
export const listYouTubeChannels = listPeople;
export async function savePerson(value: PersonChannel) {
  const { $id, $createdAt: _created, $updatedAt: _updated, ...data } = value;
  void _created; void _updated;
  const result = $id
    ? await supabase.from('portfolio_people').update({ data, updated_at: new Date().toISOString() }).eq('id', $id)
    : await supabase.from('portfolio_people').insert({ data });
  check(result.error);
}
export const saveYouTubeChannel = savePerson;
export async function archivePerson(value: PersonChannel) { return savePerson({ ...value, isActive: false }); }
export async function listSocialLinks() { return sortOrder((await load('social_links')).map((row) => unwrap(row) as unknown as SocialLink)); }
export async function listNavigationLinks() { return sortOrder((await load('navigation_links')).map((row) => unwrap(row) as unknown as NavigationLink)); }
