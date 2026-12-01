create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.is_portfolio_admin()
returns boolean language sql stable security invoker
set search_path = ''
as $$ select exists (select 1 from public.portfolio_admins where user_id = (select auth.uid())) $$;

create table if not exists public.portfolio_contents (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.portfolio_people (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.site_settings (
  id text primary key default 'site-settings' check (id = 'site-settings'),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null
);
create table if not exists public.navigation_links (
  id uuid primary key default gen_random_uuid(),
  data jsonb not null
);

alter table public.portfolio_admins enable row level security;
alter table public.portfolio_contents enable row level security;
alter table public.portfolio_people enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;
alter table public.navigation_links enable row level security;

revoke all on public.portfolio_admins from anon, authenticated;
grant select on public.portfolio_admins to authenticated;
create policy "admin sees own membership" on public.portfolio_admins for select to authenticated using (user_id = (select auth.uid()));
grant select, insert, update, delete on public.portfolio_contents, public.portfolio_people, public.site_settings, public.social_links, public.navigation_links to anon, authenticated;
revoke execute on function public.is_portfolio_admin() from anon;
grant execute on function public.is_portfolio_admin() to authenticated;

create policy "published content is public" on public.portfolio_contents for select to anon, authenticated
using ((data->>'isPublished') = 'true' and (data->>'isVisible') = 'true' and coalesce(data->>'archivedAt', '') = '');
create policy "admin reads all content" on public.portfolio_contents for select to authenticated using (public.is_portfolio_admin());
create policy "admin adds content" on public.portfolio_contents for insert to authenticated with check (public.is_portfolio_admin());
create policy "admin edits content" on public.portfolio_contents for update to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "admin deletes content" on public.portfolio_contents for delete to authenticated using (public.is_portfolio_admin());

create policy "active people are public" on public.portfolio_people for select to anon, authenticated using (data->>'isActive' = 'true');
create policy "admin reads all people" on public.portfolio_people for select to authenticated using (public.is_portfolio_admin());
create policy "admin adds people" on public.portfolio_people for insert to authenticated with check (public.is_portfolio_admin());
create policy "admin edits people" on public.portfolio_people for update to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "admin deletes people" on public.portfolio_people for delete to authenticated using (public.is_portfolio_admin());

create policy "site settings are public" on public.site_settings for select to anon, authenticated using (true);
create policy "admin adds settings" on public.site_settings for insert to authenticated with check (public.is_portfolio_admin());
create policy "admin edits settings" on public.site_settings for update to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "visible social links are public" on public.social_links for select to anon, authenticated using (data->>'isVisible' = 'true');
create policy "admin reads all social links" on public.social_links for select to authenticated using (public.is_portfolio_admin());
create policy "admin writes social links" on public.social_links for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "visible navigation links are public" on public.navigation_links for select to anon, authenticated using (data->>'isVisible' = 'true');
create policy "admin reads all navigation links" on public.navigation_links for select to authenticated using (public.is_portfolio_admin());
create policy "admin writes navigation links" on public.navigation_links for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

insert into public.site_settings (id, data) values ('site-settings', '{"brandName":"Molvess","contactTitle":"Bir Projen mi var? Konuşalım.","contactDescription":"Video düzenleme, yazılım geliştirme ya da iş birliği için benimle iletişime geçebilirsin.","contactEmail":"molves09@gmail.com","footerText":"Tüm hakları saklıdır."}') on conflict (id) do nothing;
