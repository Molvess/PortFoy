import { copyFileSync, mkdirSync } from 'node:fs';

// GitHub Pages otherwise serves /admin through 404.html and a cached /?/-redirect.
mkdirSync('dist/admin', { recursive: true });
copyFileSync('dist/index.html', 'dist/admin/index.html');
copyFileSync('dist/index.html', 'dist/admin.html');
