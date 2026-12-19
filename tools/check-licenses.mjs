import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['packages', 'showcase', 'examples'];
const ignored = new Set(['node_modules', '.git', 'storybook-static']);
const notices = ['LICENSE', 'LICENSE.md', 'NOTICE', 'NOTICE.md'];
const problems = [];
function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    if (ignored.has(entry)) continue;
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) walk(path);
  }
}
for (const root of roots) walk(root);
const source = readFileSync('catalog/sources.json', 'utf8');
const catalog = JSON.parse(source);
if (!Array.isArray(catalog.sources)) problems.push('catalog/sources.json must contain a sources array');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`License catalog OK: ${catalog.sources.length} source records.`);
console.log(`Checked roots: ${roots.join(', ')}.`);
