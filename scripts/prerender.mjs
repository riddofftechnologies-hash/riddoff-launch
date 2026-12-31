import assert from "node:assert/strict";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { JSDOM } from "jsdom";

// Load React's production renderer just as the browser build does.
process.env.NODE_ENV = "production";
const { origin, pages, redirects, render, shots, titleFor } = await import(
  "../dist-ssr/prerender.js"
);
const out = "dist";
const template = new JSDOM(readFileSync(join(out, "index.html"), "utf8"));
const { document } = template.window;
const root = document.querySelector("#root");
const idsByPath = new Map();
const links = [];
const assets = new Set();
const sitemap = [];
const host = JSON.parse(readFileSync("vercel.json", "utf8"));

function checkAsset(url) {
  if (url.origin !== origin || assets.has(url.pathname)) return;
  const file = join(out, decodeURIComponent(url.pathname));
  assert(
    statSync(file, { throwIfNoEntry: false })?.isFile(),
    `Missing asset ${file}`,
  );
  assets.add(url.pathname);
  if (file.endsWith(".css")) {
    const css = readFileSync(file, "utf8");
    for (const [, src] of css.matchAll(/url\(\s*["']?([^"'\s)]+)["']?\s*\)/g)) {
      if (!src.startsWith("#")) checkAsset(new URL(src, url));
    }
  }
}

for (const page of pages) {
  const { path, id, image, description } = page;
  assert(
    /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path),
    `Invalid static path ${path}`,
  );
  assert(!idsByPath.has(path), `Duplicate route ${path}`);
  const url = new URL(path, origin);
  const title = titleFor(page);
  const missing = id === "missing";
  const preview = new URL(image, origin);
  document.title = title;
  document.querySelector('link[rel="canonical"]').href = url.href;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[name="robots"]').content = missing
    ? "noindex, follow"
    : "index, follow";
  for (const [key, value] of Object.entries({
    title,
    description,
    url: url.href,
    image: preview.href,
  })) {
    document.querySelector(`meta[property="og:${key}"]`).content = value;
  }

  root.dataset.path = path;
  root.innerHTML = render(path);
  assert.equal(
    root.querySelectorAll("h1").length,
    1,
    `${path} must contain one h1`,
  );
  const ids = new Set();
  for (const element of document.querySelectorAll("[id]")) {
    assert(
      !ids.has(element.id),
      `${path} contains duplicate ID "${element.id}"`,
    );
    ids.add(element.id);
  }
  idsByPath.set(path, ids);
  for (const anchor of root.querySelectorAll("a[href]")) {
    const href = anchor.getAttribute("href");
    assert(href.trim(), `${path} contains an empty link`);
    const target = new URL(href, url);
    if (target.origin === origin) links.push({ path, target });
  }
  checkAsset(preview);
  for (const el of document.querySelectorAll(
    "[src],link[href]:not([rel=canonical]),video[poster]",
  )) {
    for (const key of ["src", "href", "poster"]) {
      if (el.hasAttribute(key)) checkAsset(new URL(el.getAttribute(key), url));
    }
  }

  const output = join(
    out,
    path === "/" ? "index.html" : path.slice(1) + ".html",
  );
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, template.serialize());
  if (!missing) sitemap.push(`  <url><loc>${url.href}</loc></url>`);
}
template.window.close();

// Validate links after every target, including later pages, has been rendered.
for (const { path, target } of links) {
  const destination = redirects[target.pathname] ?? target.pathname;
  const ids = idsByPath.get(destination);
  assert(ids, `Broken link on ${path}: ${target.href}`);
  const hash = decodeURIComponent(target.hash.slice(1));
  assert(!hash || ids.has(hash), `Broken anchor on ${path}: ${target.href}`);
}
// The gallery only renders the selected screenshot in the initial document.
for (const [name] of shots)
  checkAsset(new URL(`/product-visuals/${name}.png`, origin));
for (const [source, destination] of Object.entries(redirects)) {
  assert(idsByPath.has(destination), `Missing redirect target ${destination}`);
  assert(
    host.redirects.some(
      (rule) =>
        rule.source === source &&
        rule.destination === destination &&
        rule.permanent,
    ),
    `Check redirect for ${source} in vercel.json`,
  );
}

writeFileSync(
  join(out, "sitemap.xml"),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemap,
    "</urlset>",
    "",
  ].join("\n"),
);
console.log(
  `Rendered ${pages.length} pages with ${sitemap.length} sitemap URLs. Checked ${links.length} links and ${assets.size} assets.`,
);
