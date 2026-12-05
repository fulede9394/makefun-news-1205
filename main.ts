// Entry program for news-image-20261205 ("Sum up 5 December's world news").
//
// The entry image is bundled in this repository as entry.png and was drawn
// at build time from the verified 5 December 2026 fact sheet. This program
// does no drawing and needs no network: it copies the bundled image into
// the output directory and validates it against the competition gate
// (PNG, at most 1024x1024 px, at most 1 MiB) before finishing.
//
// Standard library only: node:fs, node:path, node:url.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// Configuration: every rule the gate checks, in one place.
// ---------------------------------------------------------------------------
const CONFIG = {
  entryFileName: "entry.png",
  maxBytes: 1048576, // 1 MiB
  maxWidth: 1024,
  maxHeight: 1024,
  pngMagic: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  defaultOutputDir: "/output",
} as const;

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
function bundledEntryPath(): string {
  // The image ships beside this file in the repository snapshot.
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, CONFIG.entryFileName);
}

function outputDir(): string {
  return resolve(process.env.MAKEFUN_OUTPUT_DIR ?? CONFIG.defaultOutputDir);
}

function outputEntryPath(): string {
  return join(outputDir(), CONFIG.entryFileName);
}

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------
interface PngGeometry {
  width: number;
  height: number;
}

function readPngGeometry(bytes: Buffer): PngGeometry {
  if (bytes.length < 33) {
    throw new Error(`entry is ${bytes.length} bytes, too short to be a PNG`);
  }
  if (!bytes.subarray(0, 8).equals(CONFIG.pngMagic)) {
    throw new Error("entry does not start with the PNG magic bytes");
  }
  const ihdrLength = bytes.readUInt32BE(8);
  const ihdrType = bytes.toString("ascii", 12, 16);
  if (ihdrType !== "IHDR" || ihdrLength !== 13) {
    throw new Error(`first chunk is ${ihdrType} (${ihdrLength}), expected IHDR (13)`);
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function validate(bytes: Buffer): PngGeometry {
  if (bytes.length > CONFIG.maxBytes) {
    throw new Error(
      `entry is ${bytes.length} bytes, over the ${CONFIG.maxBytes} byte limit`,
    );
  }
  const geometry = readPngGeometry(bytes);
  if (geometry.width > CONFIG.maxWidth || geometry.height > CONFIG.maxHeight) {
    throw new Error(
      `entry is ${geometry.width}x${geometry.height}, over the ` +
        `${CONFIG.maxWidth}x${CONFIG.maxHeight} limit`,
    );
  }
  if (geometry.width === 0 || geometry.height === 0) {
    throw new Error("entry has a zero dimension");
  }
  // Guard: a complete PNG must end with an IEND chunk; reject truncations.
  if (!bytes.includes(Buffer.from("IEND"))) {
    throw new Error("entry has no IEND chunk (truncated PNG)");
  }
  return geometry;
}

// ---------------------------------------------------------------------------
// Copy + verify
// ---------------------------------------------------------------------------
function publishEntry(): PngGeometry {
  const source = bundledEntryPath();
  if (!existsSync(source)) {
    throw new Error(`bundled entry not found at ${source}`);
  }
  const bytes = readFileSync(source);
  const geometry = validate(bytes);

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = outputEntryPath();
  copyFileSync(source, target);

  // Confirm the published bytes are exactly the validated ones.
  const written = readFileSync(target);
  if (!written.equals(bytes)) {
    throw new Error("published entry differs from the validated bytes");
  }
  const size = statSync(target).size;
  if (size !== bytes.length) {
    throw new Error(`published entry size ${size} != validated ${bytes.length}`);
  }
  return geometry;
}

function main(): void {
  const geometry = publishEntry();
  console.log(
    `wrote ${outputEntryPath()} (${geometry.width}x${geometry.height}, ` +
      `${statSync(outputEntryPath()).size} bytes)`,
  );
}

main();
