import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error('Supabase bağlantısı yapılandırılmadı.');

export const supabase = createClient(url, key);

export async function isAdmin() {
  const { data: user, error: authError } = await supabase.auth.getUser();
  if (authError || !user.user) return false;
  const { data, error } = await supabase.rpc('is_portfolio_admin');
  if (error) throw error;
  return data === true;
}
