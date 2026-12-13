// Lantern Maze build/verify script. No dependencies.
// Run with Node 22+ (type stripping) or Node 24:  node main.ts
// It verifies the self-contained game file and copies it to out/.
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const source: string = join(root, "game", "index.html");
const outDir: string = join(root, "out");
const outFile: string = join(outDir, "index.html");

if (!existsSync(source)) {
  console.error(`Missing game file: ${source}`);
  process.exit(1);
}

const html: string = readFileSync(source, "utf8");

// The game must play offline from static files: no external requests at all.
const forbidden: RegExp[] = [
  /https?:\/\//i,
  /<script[^>]+src\s*=/i,
  /<link[^>]+href\s*=/i,
  /<img[^>]+src\s*=/i,
  /url\s*\(/i,
  /\bfetch\s*\(/,
  /XMLHttpRequest/,
  /WebSocket/,
];
for (const pattern of forbidden) {
  if (pattern.test(html)) {
    console.error(`Offline check failed: found ${pattern} in game/index.html`);
    process.exit(1);
  }
}

const required: string[] = [
  "Lantern",
  "minimap",
  "ArrowUp",
  "bfsPath",
  "generateMaze",
  "AudioContext",
];
for (const marker of required) {
  if (!html.includes(marker)) {
    console.error(`Feature check failed: "${marker}" not found in game/index.html`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, outFile);

const sha256: string = createHash("sha256").update(html).digest("hex");
const manifest = {
  game: "Lantern Maze",
  entry: "index.html",
  sourceBytes: statSync(source).size,
  sha256,
  offline: true,
  externalRequests: 0,
  builtWith: `node ${process.version}`,
};
writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

console.log(`OK  game/index.html  ${manifest.sourceBytes} bytes  sha256 ${sha256.slice(0, 16)}...`);
console.log(`OK  copied to out/index.html (offline, 0 external requests)`);
console.log("Play: open game/index.html or out/index.html in a desktop browser.");
