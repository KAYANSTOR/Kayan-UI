import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const webDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(webDir, 'public');
const sourceDir = join(publicDir, 'ui-moments');
const outputFile = join(webDir, 'src', 'data', 'uiMomentsCatalog.json');
const noop = () => {};

// The upstream works.js publishes its source catalog on window.WORKS.
globalThis.window = {
  matchMedia: () => ({ matches: false, addListener: noop, removeListener: noop }),
  location: { hash: '' },
  document: {
    documentElement: { dataset: {} },
    body: { insertAdjacentHTML: noop },
  },
};
globalThis.matchMedia = globalThis.window.matchMedia;

await import(pathToFileURL(join(sourceDir, 'gallery', 'works.js')).href);
const [{ buildCatalog }, { otherWorks }] = await Promise.all([
  import(pathToFileURL(join(sourceDir, 'assets', 'catalog.mjs')).href),
  import(pathToFileURL(join(sourceDir, 'assets', 'other-catalog.mjs')).href),
]);

const featured = buildCatalog(globalThis.window.WORKS);
const sourceItems = [
  ...featured.map((item) => ({ ...item, featured: true })),
  ...otherWorks.map((item) => ({ ...item, featured: false })),
];
const uniqueIds = new Set(sourceItems.map((item) => item.id));
if (featured.length !== 144 || otherWorks.length !== 181 || uniqueIds.size !== 325) {
  throw new Error(`Unexpected UI Moments catalog shape: ${featured.length}+${otherWorks.length}, ${uniqueIds.size} unique IDs`);
}

const items = sourceItems.map((item) => {
  const previewUrl = item.demo
    ? `/ui-moments/${String(item.demo).replace(/^\/+/, '')}`
    : `/ui-moments/loader-preview.html?item=${encodeURIComponent(item.id)}`;
  const previewPath = new URL(previewUrl, 'https://kayan.example').pathname;
  const localFile = resolve(publicDir, `.${previewPath}`);
  if (!existsSync(localFile)) {
    throw new Error(`Missing local UI Moments preview for ${item.id}: ${previewUrl}`);
  }

  return {
    id: item.id,
    title: item.title ?? item.en ?? item.id,
    englishTitle: item.en ?? item.title ?? item.id,
    type: item.type ?? 'Interactive example',
    summary: item.summary ?? '',
    category: item.category ?? 'other',
    library: item.library?.name ?? (item.original ? 'UI Moments' : item.source ?? 'UI Moments'),
    sourceUrl: item.credit?.url ?? 'https://github.com/guanmo-ai/ui-moments',
    tags: Array.isArray(item.tags) ? item.tags : [],
    featured: item.featured,
    previewUrl,
  };
});

mkdirSync(dirname(outputFile), { recursive: true });
writeFileSync(outputFile, `${JSON.stringify(items, null, 2)}\n`);
console.log(`Wrote ${items.length} UI Moments reference entries to ${outputFile}`);
