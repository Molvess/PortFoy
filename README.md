# Molvess Portfolio

React, TypeScript, Vite ve Supabase ile hazırlanan portfolyo. Ziyaretçi sayfası `molvess.me`, yönetim paneli `molvess.me/admin` adresindedir.

## Yerelde çalıştırma

Node.js kurulu olmalı. Depoyu açıp proje klasöründe:

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

`.env.local` dosyasına Supabase projesinin URL'sini ve **publishable** anahtarını yaz. Bu dosya Git'e eklenmez. Değişken adları `.env.example` içinde bulunur. Servis rolü anahtarını istemci tarafına koyma.

## Değişiklikleri GitHub'a gönderme

Proje klasöründe değişen dosyaları gözden geçirip sadece göndermek istediklerini ekle:

```powershell
git status
git add README.md src public
# Başka değiştirdiğin dosyalar varsa onları da git add ile ekle.
git commit -m "Yaptığın değişikliğin kısa açıklaması"
git push origin master
```

## Elle yayınlama

`.env.local` doluyken proje klasöründe:

```powershell
npm run deploy
```

Bu komut TypeScript kontrolü ve Vite derlemesinden sonra `dist` klasörünü GitHub Pages'in `gh-pages` dalına gönderir. Kaynak kod için ayrıca yukarıdaki `git push origin master` komutunu çalıştır. Yayının `molvess.me` adresinde görünmesi önbellek nedeniyle birkaç dakika sürebilir.

Supabase tablo ve yetki yapısı: [docs/supabase-migration.md](docs/supabase-migration.md).