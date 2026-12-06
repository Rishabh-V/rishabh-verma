/**
 * Unpack a single-file MHTML / MHT save into a folder with index.html + assets.
 * Works with typical browser "Web Archive, single file" saves (not perfect for every export).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function getBoundary(raw) {
  const head = raw.slice(0, Math.min(raw.length, 4096));
  const quoted = head.match(/boundary="([^"]+)"/i);
  if (quoted) return quoted[1];
  const plain = head.match(/boundary=([^\s;]+)/i);
  return plain ? plain[1].trim() : null;
}

function parsePartHeaders(block) {
  const sep = block.indexOf("\r\n\r\n");
  const alt = sep === -1 ? block.indexOf("\n\n") : -1;
  const splitAt = sep !== -1 ? sep : alt;
  const delim = sep !== -1 ? 4 : 2;
  if (splitAt === -1) return null;
  const headerText = block.slice(0, splitAt);
  const body = block.slice(splitAt + delim);
  const headers = {};
  for (const line of headerText.split(/\r?\n/)) {
    const m = line.match(/^([^:]+):\s*(.*)$/);
    if (m) headers[m[1].toLowerCase()] = m[2].trim();
  }
  return { headers, body };
}

function sanitizeFilename(name, fallback, index) {
  const base = (name || fallback || `asset-${index}`)
    .replace(/^<|>$/g, "")
    .replace(/[?#].*$/, "")
    .split("/")
    .pop()
    .replace(/[^\w.-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `asset-${index}`;
}

function contentTypeExt(type) {
  if (!type) return ".bin";
  if (type.includes("html")) return ".html";
  if (type.includes("css")) return ".css";
  if (type.includes("javascript")) return ".js";
  if (type.includes("png")) return ".png";
  if (type.includes("jpeg") || type.includes("jpg")) return ".jpg";
  if (type.includes("gif")) return ".gif";
  if (type.includes("svg")) return ".svg";
  if (type.includes("woff2")) return ".woff2";
  if (type.includes("woff")) return ".woff";
  return ".bin";
}

function decodeBody(body, encoding) {
  if (!encoding) return body;
  if (encoding.toLowerCase().includes("base64")) {
    return Buffer.from(body.replace(/\s/g, ""), "base64");
  }
  if (encoding.toLowerCase().includes("quoted-printable")) {
    return Buffer.from(
      body
        .replace(/=\r?\n/g, "")
        .replace(/=([0-9A-F]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16))),
      "binary",
    );
  }
  return Buffer.from(body, "binary");
}

/**
 * @param {Buffer} fileBuffer
 * @param {string} outDir
 * @returns {{ htmlPath: string } | null}
 */
export function unpackMhtmlToDir(fileBuffer, outDir) {
  const raw = fileBuffer.toString("binary");
  const boundary = getBoundary(raw);
  if (!boundary) return null;

  mkdirSync(outDir, { recursive: true });
  const assetsDir = join(outDir, "_assets");
  mkdirSync(assetsDir, { recursive: true });

  const chunks = raw.split(`--${boundary}`);
  let html = "";
  const cidMap = new Map();
  let assetIndex = 0;

  for (const chunk of chunks) {
    if (!chunk.trim() || chunk.trim() === "--") continue;
    const part = parsePartHeaders(chunk);
    if (!part) continue;

    const type = part.headers["content-type"] || "";
    const encoding = part.headers["content-transfer-encoding"] || "";
    const location = part.headers["content-location"] || "";
    const cid = part.headers["content-id"] || "";
    const body = decodeBody(part.body, encoding);

    if (type.includes("text/html")) {
      const decoded = Buffer.isBuffer(body) ? body.toString("utf8") : String(body);
      // Blink/Chrome archives include multiple HTML frames; keep the main document.
      if (decoded.length > html.length) html = decoded;
      continue;
    }

    const ext = contentTypeExt(type);
    const locKey = location || cid;
    const fname = `${sanitizeFilename(locKey, "asset", assetIndex)}${ext.startsWith(".") ? ext : `.${ext}`}`;
    const assetPath = join(assetsDir, fname);
    writeFileSync(assetPath, Buffer.isBuffer(body) ? body : Buffer.from(body, "binary"));
    assetIndex += 1;

    const rel = `_assets/${fname}`;
    if (cid) {
      const id = cid.replace(/^<|>$/g, "");
      cidMap.set(id, rel);
      cidMap.set(`cid:${id}`, rel);
    }
    if (location) {
      cidMap.set(location, rel);
      if (location.toLowerCase().startsWith("cid:")) {
        const bare = location.slice(4);
        cidMap.set(bare, rel);
      }
      try {
        const u = new URL(location);
        cidMap.set(u.pathname, rel);
      } catch {
        /* not a URL */
      }
    }
  }

  if (!html || html.length < 500) return null;

  const replacements = [...cidMap.entries()].sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of replacements) {
    html = html.split(from).join(to);
  }
  html = html.replace(/href=3D"cid:/g, 'href="cid:').replace(/=3D/g, "=");

  const indexPath = join(outDir, "index.html");
  writeFileSync(indexPath, html, "utf8");
  return { htmlPath: indexPath };
}