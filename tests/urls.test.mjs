import test from 'node:test';
import assert from 'node:assert/strict';
import { safeMegaEmbedUrl, safeMegaUrl, youtubeCanonicalUrl, youtubeVideoId } from '../src/lib/urls.ts';

test('YouTube URL biçimlerini tanır', () => {
  const id = 'dQw4w9WgXcQ';
  for (const url of [`https://youtube.com/watch?v=${id}`, `https://youtu.be/${id}`, `https://youtube.com/shorts/${id}`, `https://youtube.com/live/${id}`]) assert.equal(youtubeVideoId(url), id);
  assert.equal(youtubeCanonicalUrl(`https://youtu.be/${id}`), `https://www.youtube.com/watch?v=${id}`);
});
test('geçersiz YouTube URLlerini reddeder', () => { assert.equal(youtubeVideoId('https://example.com/watch?v=dQw4w9WgXcQ'), undefined); assert.equal(youtubeVideoId('bozuk'), undefined); });
test('yalnızca anahtarlı MEGA file/folder/embed paylaşımlarını kabul eder', () => {
  assert.ok(safeMegaUrl('https://mega.nz/file/AbCdEf#shareKey'));
  assert.ok(safeMegaUrl('https://mega.nz/folder/AbCdEf#shareKey'));
  assert.ok(safeMegaUrl('https://mega.nz/embed/AbCdEf#shareKey'));
  assert.equal(safeMegaUrl('https://mega.nz/file/AbCdEf'), undefined);
  assert.equal(safeMegaUrl('https://evil.example/file/AbCdEf#shareKey'), undefined);
});
test('MEGA dosya ve embed bağlantılarını resmi oynatıcı adresine dönüştürür', () => {
  assert.equal(safeMegaEmbedUrl('https://mega.nz/file/AbCdEf#shareKey'), 'https://mega.nz/embed/AbCdEf#shareKey');
  assert.equal(safeMegaEmbedUrl('https://mega.nz/embed/AbCdEf#shareKey'), 'https://mega.nz/embed/AbCdEf#shareKey');
  assert.equal(safeMegaEmbedUrl('https://mega.nz/folder/AbCdEf#shareKey'), undefined);
  assert.equal(safeMegaEmbedUrl('https://mega.nz.evil.example/embed/AbCdEf#shareKey'), undefined);
});
