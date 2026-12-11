import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("public");
const IGNORED = /^(?:https?:|mailto:|tel:|javascript:|data:|\/\/)/i;

const errors = [];

function unescapeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (name.endsWith(".html")) checkPage(full);
  }
}

function idsIn(html) {
  const ids = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g))
    ids.add(decode(unescapeHtml(m[1])));
  for (const m of html.matchAll(/\bname="([^"]+)"/g))
    ids.add(decode(unescapeHtml(m[1])));
  return ids;
}

function resolveTarget(fromFile, href) {
  const clean = decode(unescapeHtml(href.split("#")[0].split("?")[0]));
  if (!clean) return null;
  if (clean.startsWith("/")) {
    const html = fs.readFileSync(fromFile, "utf8");
    const base = /data-basepath="([^"]*)"/.exec(html)?.[1] ?? "";
    const rel =
      base && clean.startsWith(base) ? clean.slice(base.length) : clean;
    return path.join(ROOT, rel);
  }
  return path.resolve(path.dirname(fromFile), clean);
}

function findFile(target) {
  const candidates = [
    target,
    `${target}.html`,
    path.join(target, "index.html"),
  ];
  return candidates.find((candidate) => fs.existsSync(candidate));
}

function checkPage(file) {
  const html = fs.readFileSync(file, "utf8");
  const ids = idsIn(html);
  const relFile = path.relative(ROOT, file);

  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)) {
    const raw = match[1];
    if (!raw || raw.startsWith("#") || IGNORED.test(raw)) continue;

    const target = resolveTarget(file, raw);
    if (!target) continue;
    const found = findFile(target);
    if (!found) {
      errors.push(`${relFile}: enlace roto "${raw}"`);
      continue;
    }

    const hash = raw.split("#")[1];
    if (hash) {
      const targetHtml = fs.readFileSync(found, "utf8");
      const targetIds = found === file ? ids : idsIn(targetHtml);
      if (!targetIds.has(decode(hash))) {
        errors.push(`${relFile}: ancla no encontrada "${raw}"`);
      }
    }
  }
}

walk(ROOT);

if (errors.length) {
  console.error(`Enlaces rotos (${errors.length}):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log("Enlaces internos válidos.");
