import { copyFileSync, cpSync, readdirSync, unlinkSync } from "node:fs";

// GitHub Pages serves the branch root. Only assets/ is reserved for bundles.
const files = readdirSync("dist/assets");
cpSync("dist/assets", "assets", { recursive: true });
for (const file of ["dk.png", "grad.PNG", "resume.pdf", "index.html"]) {
  copyFileSync("dist/" + file, file);
}
for (const entry of readdirSync("assets", { withFileTypes: true })) {
  if (
    entry.isFile() &&
    !files.includes(entry.name) &&
    /-[\w-]{8}\.(js|css|png|webp|woff2)$/.test(entry.name)
  )
    unlinkSync("assets/" + entry.name);
}
