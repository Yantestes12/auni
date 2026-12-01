import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
await mkdir('public/assets/optimized', { recursive: true });
for (const file of await readdir('public/assets/img')) {
  if (!file.endsWith('.jpg') || file === 'logo-auni.jpg') continue;
  for (const width of [640, 1280])
    await sharp(`public/assets/img/${file}`)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(
        `public/assets/optimized/${file.replace('.jpg', '')}-${width}.webp`,
      );
}
console.log('Imagens WebP geradas; originais preservados.');
