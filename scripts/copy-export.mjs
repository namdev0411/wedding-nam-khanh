import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const out = path.resolve("out");
const dest = path.resolve("public");
await mkdir(dest, { recursive: true });
await rm(path.join(dest, "_next"), { recursive: true, force: true });
for (const name of ["_next", "index.html", "404.html", "icon.svg"]) {
  await cp(path.join(out, name), path.join(dest, name), { recursive: true, force: true });
}
console.log("copied static export into public/");
