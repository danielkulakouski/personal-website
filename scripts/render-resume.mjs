import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

// Publish a first-page thumbnail so browsers never need to run a PDF worker.
const data = new Uint8Array(await readFile("public/resume.pdf"));
const task = getDocument({ data });
try {
  const document = await task.promise;
  const page = await document.getPage(1);
  const viewport = page.getViewport({ scale: 1640 / page.view[2] });
  const canvas = createCanvas(
    Math.ceil(viewport.width),
    Math.ceil(viewport.height),
  );
  await page.render({ canvas, viewport }).promise;
  await mkdir("src/generated", { recursive: true });
  await writeFile("src/generated/resume.webp", await canvas.encode("webp", 94));
} finally {
  await task.destroy();
}
