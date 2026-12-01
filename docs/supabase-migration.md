# Supabase geçişi

Supabase projesi: `PortFoy` (`gpnsketrtxqxkdhvtetd`, `eu-central-1`).

## Durum

- Veritabanı ve RLS kuralları: `supabase/migrations/20261201_portfolio.sql`.
- Eylül 2026 tarihli mantıksal Appwrite yedeğinden bir proje, iki kanal ve site ayarları aktarıldı.
- Bu yedek eksiksiz değildir. Appwrite'da başka kayıtlar varsa ayrıca bulunup taşınmalıdır.
- İstemci ayarları `.env.local` içinde. Bu dosya Git'e eklenmez. Yayına alma ortamına `VITE_SUPABASE_URL` ve `VITE_SUPABASE_PUBLISHABLE_KEY` eklenmelidir.
- `molves09@gmail.com` davet edildi, e-posta doğrulandı ve kullanıcının UUID'si `portfolio_admins` tablosuna eklendi.
- 1 Aralık 2026'da GitHub Pages dağıtımı yapıldı; canlı ana sayfa ve `/admin` giriş ekranı doğrulandı.

## Yetkiler

Ziyaretçiler yalnızca yayınlanmış ve görünür içerikleri ve aktif kanalları okur. Admin kullanıcıları `portfolio_admins` üyeliği ile yazabilir. Servis rolü anahtarı tarayıcı koduna veya `VITE_` değişkenlerine konmamalıdır.

## Yayına alma sırası

1. Eksik Appwrite içeriklerini kurtar veya admin panelinden yeniden oluştur.
2. Canlı admin panelinde içerik ekleme/düzenleme akışını doğrula.
3. Kaynak kodunu GitHub `master` dalına, derlemeyi `gh-pages` dalına gönder.
