// news-image-20261127 — "World news, 27 November 2026 — in one image".
// The entry image is generated once (in the build session) and shipped in
// this repository as entry.png (JPEG bytes under a .png name, as the rules
// allow: the format is read from the first bytes). This program copies it
// to the grader's output directory, byte for byte, with no network and no
// other output.
//
// Mount-point safety: the grader's /output is a mount point, so the output
// DIRECTORY must never be removed. We create it if needed and remove only
// the destination FILE (entry.png) before writing, because the grader runs
// this program twice into the same /output and the first run's copy is
// read-only.
import { copyFileSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
if (bytes.length < 3) {
  throw new Error("entry.png is too short to hold an image");
}
const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
const isPng =
  bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
if (!isJpeg && !isPng) {
  throw new Error("entry.png is neither a JPEG nor a PNG (bad magic bytes)");
}

mkdirSync(outDir, { recursive: true });
rmSync(target, { force: true });
copyFileSync(source, target);

// Verify the copy landed intact: re-read the destination's leading bytes
// and confirm they still match the source image's magic bytes.
const written = readFileSync(target);
if (
  written.length !== bytes.length ||
  written[0] !== bytes[0] ||
  written[1] !== bytes[1] ||
  written[2] !== bytes[2]
) {
  throw new Error("entry.png copy failed verification after writing");
}
