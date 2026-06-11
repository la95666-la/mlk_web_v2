#!/usr/bin/env node
/**
 * Download every asset referenced by the kdnavien.co.kr homepage into ./public.
 *
 * - Asset list is in scripts/.assets.json (paths starting with "/").
 * - Concurrency: 4 parallel downloads.
 * - Skips files that already exist with non-zero size.
 * - Creates parent dirs as needed.
 * - Reports counts, byte totals, and any errors.
 */

import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const PUBLIC_DIR = join(ROOT, "public");
const ASSETS_FILE = join(__dirname, ".assets.json");
const BASE_URL = "https://www.kdnavien.co.kr";
const CONCURRENCY = 4;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const HEADERS = {
  "User-Agent": USER_AGENT,
  Accept: "*/*",
  "Accept-Language": "en-US,en;q=0.9,ko;q=0.8",
  Referer: BASE_URL + "/",
};

async function fileExistsNonEmpty(path) {
  try {
    const s = await stat(path);
    return s.isFile() && s.size > 0;
  } catch {
    return false;
  }
}

async function downloadOne(assetPath) {
  const url = BASE_URL + assetPath;
  const outPath = join(PUBLIC_DIR, assetPath.replace(/^\//, ""));

  if (await fileExistsNonEmpty(outPath)) {
    const s = await stat(outPath);
    return { assetPath, status: "skip", bytes: s.size };
  }

  await mkdir(dirname(outPath), { recursive: true });

  const res = await fetch(url, { headers: HEADERS, redirect: "follow" });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  if (!res.body) {
    throw new Error("Empty response body");
  }
  await pipeline(res.body, createWriteStream(outPath));
  const s = await stat(outPath);
  if (s.size === 0) {
    throw new Error("Wrote 0 bytes");
  }
  return { assetPath, status: "ok", bytes: s.size };
}

async function runPool(items, worker, concurrency) {
  const results = [];
  let idx = 0;
  const runners = Array.from({ length: concurrency }, async () => {
    while (true) {
      const i = idx++;
      if (i >= items.length) return;
      const item = items[i];
      try {
        const r = await worker(item);
        results.push(r);
        const tag =
          r.status === "ok"
            ? "OK "
            : r.status === "skip"
              ? "SKP"
              : "???";
        console.log(`[${tag}] ${item} (${formatBytes(r.bytes)})`);
      } catch (err) {
        results.push({ assetPath: item, status: "err", error: err.message });
        console.log(`[ERR] ${item} — ${err.message}`);
      }
    }
  });
  await Promise.all(runners);
  return results;
}

function formatBytes(b) {
  if (b == null) return "?";
  if (b < 1024) return `${b}B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)}KB`;
  return `${(b / 1024 / 1024).toFixed(2)}MB`;
}

async function main() {
  const raw = await readFile(ASSETS_FILE, "utf8");
  const assets = JSON.parse(raw);
  console.log(`Discovered ${assets.length} assets. Base: ${BASE_URL}`);
  console.log(`Output: ${PUBLIC_DIR}`);
  console.log(`Concurrency: ${CONCURRENCY}\n`);

  const results = await runPool(assets, downloadOne, CONCURRENCY);

  const ok = results.filter((r) => r.status === "ok");
  const skipped = results.filter((r) => r.status === "skip");
  const errors = results.filter((r) => r.status === "err");
  const totalBytes =
    ok.reduce((a, r) => a + (r.bytes || 0), 0) +
    skipped.reduce((a, r) => a + (r.bytes || 0), 0);

  console.log("\n────────────────────────────");
  console.log(`Downloaded:  ${ok.length}`);
  console.log(`Skipped:     ${skipped.length} (already existed)`);
  console.log(`Errors:      ${errors.length}`);
  console.log(`Total bytes: ${formatBytes(totalBytes)}`);

  if (errors.length > 0) {
    console.log("\nERRORS:");
    for (const e of errors) console.log(`  - ${e.assetPath}: ${e.error}`);
  }

  // Write a manifest the parent skill can consume.
  await writeFile(
    join(__dirname, ".assets-report.json"),
    JSON.stringify(
      {
        downloaded: ok.length,
        skipped: skipped.length,
        errors: errors.map((e) => ({ path: e.assetPath, error: e.error })),
        totalBytes,
      },
      null,
      2,
    ),
  );

  if (errors.length > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(2);
});
