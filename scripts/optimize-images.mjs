// Converts the source screenshots in assets-src/ into responsive WebP files in public/work/.
// Run `npm run images` after adding or replacing a screenshot. Output names: <name>-<width>.webp
import sharp from 'sharp';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src';
const OUT = 'public/work';
const manifest = {};

for (const project of await readdir(SRC)) {
  const dir = path.join(SRC, project);
  await mkdir(path.join(OUT, project), { recursive: true });
  for (const file of (await readdir(dir)).filter((f) => /\.(png|jpe?g)$/i.test(f))) {
    const name = file.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const img = sharp(path.join(dir, file));
    const { width, height } = await img.metadata();
    const portrait = height > width;
    const widths = (portrait ? [420, 840] : [960, 1920]).filter((w) => w <= width);
    // Keep the source width too when it falls between the standard sizes (e.g. a 1600px photo).
    if (!widths.length || (widths[widths.length - 1] < width && width < (portrait ? 840 : 1920))) widths.push(width);
    for (const w of widths) {
      await sharp(path.join(dir, file))
        .resize({ width: w })
        .webp({ quality: portrait ? 80 : 78, effort: 6 })
        .toFile(path.join(OUT, project, `${name}-${w}.webp`));
    }
    manifest[`${project}/${name}`] = { widths, ratio: +(width / height).toFixed(4) };
    console.log(`${project}/${name}`, widths.join(','));
  }
}
await writeFile('src/content/images.json', JSON.stringify(manifest, null, 2) + '\n');
