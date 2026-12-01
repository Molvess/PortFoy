import { useEffect, useState } from 'react';
import { isAdmin, supabase } from '../lib/supabase';
import AdminLogin from '../components/AdminLogin';
import AdminDashboard from '../components/AdminDashboardV2';

export default function Admin() {
  const [state, setState] = useState<'checking' | 'guest' | 'forbidden' | 'admin'>('checking');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordReady, setPasswordReady] = useState(localStorage.getItem('portfolio-password-ready') === '1');
  const verify = async () => {
    setState('checking');
    try {
      const { data } = await supabase.auth.getUser();
      setState(!data.user ? 'guest' : await isAdmin() ? 'admin' : 'forbidden');
    } catch { setState('guest'); }
  };
  useEffect(() => {
    queueMicrotask(() => void verify());
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      // SIGNED_IN also fires when an existing session is restored or a tab regains focus.
      // AdminLogin calls verify after a real sign in, so only recovery needs this listener.
      if (event === 'PASSWORD_RECOVERY') {
        window.setTimeout(() => void verify(), 0);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);
  if (state === 'checking') return <div className="flex min-h-screen items-center justify-center bg-dark"><div className="h-10 w-10 animate-spin rounded-full border-2 border-neon-purple border-t-transparent" aria-label="Oturum kontrol ediliyor" /></div>;
  if (state === 'guest') return <AdminLogin onLogin={() => void verify()} />;
  if (state === 'forbidden') return <div className="flex min-h-screen items-center justify-center bg-dark px-4 text-center"><div><h1 className="text-2xl font-bold text-white">Bu hesap admin değil</h1><p className="mt-2 text-text-secondary">Yönetim paneli yalnızca yetkili hesaplara açıktır.</p><button onClick={() => void supabase.auth.signOut().then(() => setState('guest'))} className="mt-6 rounded-xl bg-white/10 px-5 py-3 text-white">Başka hesapla giriş yap</button></div></div>;
  return <><AdminDashboard />{!passwordReady && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-4"><form onSubmit={(event) => { event.preventDefault(); void supabase.auth.updateUser({ password }).then(({ error }) => { if (error) { setPasswordError(error.message); return; } localStorage.setItem('portfolio-password-ready', '1'); setPasswordReady(true); setPassword(''); }); }} className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-dark-card p-6 text-white"><h2 className="text-xl font-bold">Admin şifreni belirle</h2><p className="text-sm text-text-secondary">Davetle gelen hesabın için yeni bir şifre oluştur. Şifreyi yalnızca sen girersin.</p><input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl bg-dark-secondary p-3" placeholder="En az 8 karakter" />{passwordError && <p className="text-sm text-red-400">{passwordError}</p>}<button className="w-full rounded-xl bg-neon-purple p-3 font-semibold">Şifreyi kaydet</button></form></div>}</>;
}
