// news-image-20261127 — copy the finished front page into the output folder.
// The 27 November 2026 front page is already rendered as entry.png next to
// this file. This program only copies those exact bytes to
// $MAKEFUN_OUTPUT_DIR/entry.png (or /output when the variable is unset).
// It reads nothing from the network and draws nothing at run time, so two
// runs always write the same bytes.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SLUG = "news-image-20261127";

function fail(message: string): never {
  throw new Error(`${SLUG}: ${message}`);
}

function copyEntry(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  if (!existsSync(source)) {
    fail(`entry.png not found in ${here}`);
  }
  const image = readFileSync(source);
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (image.length < 8 || !image.subarray(0, 8).equals(pngMagic)) {
    fail("entry.png does not start with a PNG signature");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  writeFileSync(target, image);
  const written = readFileSync(target);
  if (!written.equals(image)) {
    fail("output differs from entry.png after copy");
  }
  console.log(`entry.png copied (${image.length} bytes)`);
}

copyEntry();
