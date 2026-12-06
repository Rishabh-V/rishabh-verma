#!/usr/bin/env node
/**
 * Import saved HTML / MHT / MHTML media coverage into the site repo.
 *
 * Usage:
 *   npm run import:media -- --input "/path/to/rishabh_media"
 *   npm run import:media -- --input "./rishabh_media" --dry-run
 *
 * Output (per file):
 *   public/media/coverage/<slug>/article.pdf
 *   public/media/coverage/<slug>/thumb.png   (optional viewport capture)
 *   src/data/media-coverage.generated.json   (manifest for the Updates page, later)
 *
 * Requirements: npx playwright install chromium   (once, after npm install)
 */
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { unpackMhtmlToDir } from "./lib/mhtml-unpack.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_COVERAGE = join(ROOT, "public/media/coverage");
const MANIFEST_PATH = join(ROOT, "src/data/media-coverage.generated.json");
const WORK_DIR = join(ROOT, ".cache/media-import");

function loadManifest() {
  try {
    return JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  } catch {
    return { items: [] };
  }
}

const SUPPORTED = new Set([".html", ".htm", ".mht", ".mhtml"]);

function parseArgs(argv) {
  const args = { input: "", dryRun: false, skipPdf: false, limit: 0, only: [] };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--input" || a === "-i") {
      args.input = argv[i + 1] ?? "";
      i += 1;
    } else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--skip-pdf") args.skipPdf = true;
    else if (a === "--limit") {
      args.limit = Number(argv[i + 1]) || 0;
      i += 1;
    } else if (a === "--only") {
      args.only.push(argv[i + 1] ?? "");
      i += 1;
    } else if (a === "--help" || a === "-h") {
      args.help = true;
    }
  }
  return args;
}

function printHelp() {
  console.log(`
Import media coverage saves (HTML / MHT) → PDF + manifest

  npm run import:media -- --input "/absolute/path/to/rishabh_media"

Options:
  --input, -i    Folder with .html, .htm, .mht, .mhtml files (searched recursively)
  --dry-run      List files and slugs only; no PDF generation
  --skip-pdf     Copy/unpack HTML only into public/media/coverage/<slug>/index.html
  --limit N      Process at most N files (for testing)

First-time setup:
  npm install
  npx playwright install chromium
`);
}

function slugify(name) {
  return name
    .replace(/\.(html?|mht(ml)?)$/i, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "coverage-item";
}

function isAssetDir(name) {
  return name.includes("_files") || name.includes(".files") || name === "_assets";
}

function walkFiles(dir, acc = [], depth = 0) {
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, ent.name);
    if (ent.isDirectory()) {
      if (ent.name.startsWith(".") || isAssetDir(ent.name)) continue;
      if (depth === 0) walkFiles(p, acc, depth + 1);
    } else if (ent.isFile() && depth === 0) {
      const ext = extname(ent.name).toLowerCase();
      if (SUPPORTED.has(ext)) acc.push(p);
    }
  }
  return acc;
}

function guessMetadata(html) {
  const title =
    html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ||
    "";
  const outlet =
    html.match(/<meta[^>]+property=["']og:site_name["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    "";
  const date =
    html.match(/<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']+)["']/i)?.[1]?.slice(0, 10) ||
    "";
  return { title, outlet, date };
}

function readHtmlSnippet(path) {
  try {
    const buf = readFileSync(path);
    const start = buf.slice(0, 200_000).toString("utf8");
    return start;
  } catch {
    return "";
  }
}

async function loadPlaywright() {
  try {
    const pw = await import("playwright");
    return pw.chromium;
  } catch {
    console.error(
      "\nPlaywright is required for PDF export. Run:\n  npm install\n  npx playwright install chromium\n",
    );
    process.exit(1);
  }
}

async function renderPdfAndThumb(chromium, htmlFileUrl, outDir, { skipPdf }) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 2,
  });
  await page.emulateMedia({ media: "screen" });
  await page.goto(htmlFileUrl, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForTimeout(2_500);
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);

  const thumbPath = join(outDir, "thumb.png");
  await page.screenshot({
    path: thumbPath,
    fullPage: false,
    clip: { x: 0, y: 0, width: 1280, height: 720 },
  });

  if (!skipPdf) {
    const pdfPath = join(outDir, "article.pdf");
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "10mm", bottom: "10mm", left: "8mm", right: "8mm" },
    });
  }

  await browser.close();
}

function prepareHtmlSource(filePath, slug) {
  const ext = extname(filePath).toLowerCase();
  const workSlug = join(WORK_DIR, slug);

  if (ext === ".mht" || ext === ".mhtml") {
    rmSync(workSlug, { recursive: true, force: true });
    const unpacked = unpackMhtmlToDir(readFileSync(filePath), workSlug);
    if (!unpacked) return null;
    return unpacked.htmlPath;
  }

  // Standalone HTML: copy into work dir so relative assets beside the file still resolve
  const srcDir = dirname(filePath);
  rmSync(workSlug, { recursive: true, force: true });
  mkdirSync(workSlug, { recursive: true });
  const destHtml = join(workSlug, "index.html");
  const html = readFileSync(filePath);
  writeFileSync(destHtml, html);

  const stem = basename(filePath, ext);
  const assetDirCandidates = [
    `${stem}_files`,
    `${stem}.files`,
    `${stem}_files`.replace(/[^\w.-]+/g, "_"),
  ];
  for (const ent of readdirSync(srcDir, { withFileTypes: true })) {
    if (!ent.isDirectory()) continue;
    const sibling = join(srcDir, ent.name);
    const isAsset =
      ent.name === `${stem}_files` ||
      ent.name.startsWith(`${stem.slice(0, 40)}`) && ent.name.includes("_files") ||
      assetDirCandidates.includes(ent.name) ||
      ent.name.includes("_files") ||
      ent.name.includes(".files");
    if (!isAsset) continue;
    cpSync(sibling, join(workSlug, ent.name), { recursive: true });
  }
  return destHtml;
}

function publishToPublic(slug, workHtmlPath, { dryRun, skipPdf }) {
  const pubDir = join(OUT_COVERAGE, slug);
  if (dryRun) return pubDir;

  mkdirSync(pubDir, { recursive: true });
  const workRoot = dirname(workHtmlPath);
  if (skipPdf) {
    cpSync(workRoot, pubDir, { recursive: true });
  }
  return pubDir;
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.help || !args.input) {
    printHelp();
    process.exit(args.help ? 0 : 1);
  }

  const inputDir = resolve(args.input);
  if (!existsSync(inputDir)) {
    console.error(`Input folder not found: ${inputDir}`);
    process.exit(1);
  }

  let files = walkFiles(inputDir).sort();
  if (args.only.length) {
    const needles = args.only.filter(Boolean).map((s) => s.toLowerCase());
    files = files.filter((f) => needles.some((n) => basename(f).toLowerCase().includes(n)));
  }
  if (args.limit > 0) files = files.slice(0, args.limit);

  if (files.length === 0) {
    console.log(`No .html / .mht / .mhtml files under ${inputDir}`);
    process.exit(0);
  }

  console.log(`Found ${files.length} file(s) under ${inputDir}\n`);

  const slugCounts = new Map();
  const manifest = [];

  let chromium = null;
  if (!args.dryRun && !args.skipPdf) {
    chromium = await loadPlaywright();
  }

  mkdirSync(WORK_DIR, { recursive: true });
  mkdirSync(OUT_COVERAGE, { recursive: true });

  for (const filePath of files) {
    const base = basename(filePath);
    let slug = slugify(base);
    const n = (slugCounts.get(slug) ?? 0) + 1;
    slugCounts.set(slug, n);
    if (n > 1) slug = `${slug}-${n}`;

    console.log(`→ ${base}`);
    console.log(`  slug: ${slug}`);

    if (args.dryRun) {
      manifest.push({
        id: slug,
        slug,
        title: base.replace(/\.[^.]+$/, ""),
        outlet: "",
        date: "",
        excerpt: "",
        href: `/media/coverage/${slug}/article.pdf`,
        thumb: `/media/coverage/${slug}/thumb.png`,
        sourceFile: base,
      });
      continue;
    }

    const workHtml = prepareHtmlSource(filePath, slug);
    if (!workHtml) {
      console.warn(`  ⚠ Could not unpack MHTML; skip`);
      continue;
    }

    const pubDir = publishToPublic(slug, workHtml, args);
    const fileUrl = `file://${workHtml}`;

    const meta = guessMetadata(readHtmlSnippet(workHtml));
    const title = meta.title || base.replace(/\.[^.]+$/, "");
    const date =
      meta.date ||
      (() => {
        try {
          const m = statSync(filePath).mtime;
          return m.toISOString().slice(0, 10);
        } catch {
          return "";
        }
      })();

    if (!args.skipPdf && chromium) {
      try {
        await renderPdfAndThumb(chromium, fileUrl, pubDir, { skipPdf: false });
        console.log(`  ✓ article.pdf + thumb.png`);
      } catch (err) {
        console.warn(`  ⚠ PDF failed: ${err.message}`);
        console.warn(`  → Try opening the save locally and Print → PDF, then place at public/media/coverage/${slug}/article.pdf`);
      }
    } else {
      console.log(`  ✓ unpacked to work dir (skip-pdf)`);
    }

    manifest.push({
      id: slug,
      slug,
      title,
      outlet: meta.outlet,
      date,
      excerpt: title,
      href: args.skipPdf ? `/media/coverage/${slug}/` : `/media/coverage/${slug}/article.pdf`,
      thumb: `/media/coverage/${slug}/thumb.png`,
      sourceFile: base,
    });
  }

  if (!args.dryRun) {
    let items = manifest;
    if (args.only.length) {
      const previous = loadManifest().items ?? [];
      const touched = new Set(manifest.map((m) => m.slug));
      items = [...manifest, ...previous.filter((p) => !touched.has(p.slug))];
    }
    const payload = {
      importedAt: new Date().toISOString(),
      sourceDir: inputDir,
      items: items.sort((a, b) => (b.date || "").localeCompare(a.date || "")),
    };
    writeFileSync(MANIFEST_PATH, `${JSON.stringify(payload, null, 2)}\n`);
    console.log(`\nWrote manifest: ${MANIFEST_PATH}`);
    console.log(`Assets under:     ${OUT_COVERAGE}`);
    console.log("\nNext: review titles/outlets in the manifest, then wire the Updates page section.");
  } else {
    console.log(`\nDry run: ${manifest.length} item(s). Re-run without --dry-run to generate PDFs.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});