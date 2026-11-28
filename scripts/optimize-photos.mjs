import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "/cursor/stores/self/media/photos";
const OUT = path.resolve("public/photos");
const MANIFEST = path.resolve("src/lib/photo-manifest.json");

await mkdir(OUT, { recursive: true });
await mkdir(path.dirname(MANIFEST), { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f)).sort();
const manifest = [];

for (const file of files) {
  const id = file.replace(/\.jpe?g$/i, "");
  const input = sharp(path.join(SRC, file)).rotate();

  const make = async (suffix, max, quality) => {
    const name = suffix ? `${id}${suffix}.webp` : `${id}.webp`;
    const info = await input
      .clone()
      .resize(max, max, { fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(path.join(OUT, name));
    return { name, w: info.width, h: info.height };
  };

  const full = await make("", 1440, 78);
  const sm = await make("-sm", 720, 72);
  const lg = await make("-lg", 1920, 80);

  const blurBuf = await input
    .clone()
    .resize(24, 24, { fit: "inside" })
    .webp({ quality: 28 })
    .toBuffer();
  const blurDataUrl = `data:image/webp;base64,${blurBuf.toString("base64")}`;

  manifest.push({
    id,
    file,
    width: full.w,
    height: full.h,
    src: `/photos/${full.name}`,
    srcSm: `/photos/${sm.name}`,
    srcLg: `/photos/${lg.name}`,
    blurDataUrl,
  });
  console.log(`ok ${id} ${full.w}x${full.h} (exif-rotated)`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`wrote ${manifest.length} photos`);
