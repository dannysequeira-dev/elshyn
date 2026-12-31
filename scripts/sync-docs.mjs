// Generates site and Wiki Markdown from docs/manual. Every input and target is validated before anything is written.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, lstatSync, renameSync, rmSync } from 'node:fs';
import { resolve, dirname, relative, sep, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const source = resolve(root, 'docs/manual');
const generated = ['site/src/content/docs', 'wiki'].map(d => resolve(root, d));
const check = process.argv.includes('--check');
const limit = 1024 * 1024;

const stat = path => { try { return lstatSync(path); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
const name = path => relative(root, path).split(sep).join('/');

// Refuses paths outside the repository and symlinks or junctions on any component below it.
function contained(path) {
  const rel = relative(root, path);
  if (!rel || rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel)) throw new Error(`Path outside repository: ${path}`);
  let current = root;
  for (const part of rel.split(sep)) {
    current = resolve(current, part);
    const s = stat(current);
    if (!s) break;
    if (s.isSymbolicLink()) throw new Error(`Symlink or junction not allowed: ${name(current)}`);
  }
  return path;
}

function walk(dir) {
  return readdirSync(contained(dir), { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : 1))
    .flatMap(entry => {
      const path = resolve(dir, entry.name);
      if (entry.isDirectory()) return walk(path);
      if (!entry.isFile()) throw new Error(`Symlink or special file not allowed: ${name(path)}`);
      return [path];
    });
}

// Canonical docs use a deliberately narrow Markdown subset, so that this check cannot disagree with a renderer:
// fences start in column one, inline code stays on one line, and there are no escaped backticks or reference links.
// Returns the text outside code.
function prose(raw) {
  const kept = [];
  let fence = null;
  for (const line of raw.split('\n')) {
    const marker = line.match(/^([ \t>*+\-.)0-9]*)(`{3,}|~{3,})(.*)$/);
    if (marker && marker[1]) throw new Error('Indented or nested code fence');
    if (fence) {
      if (marker && marker[2][0] === fence[0] && marker[2].length >= fence.length && !marker[3].trim()) fence = null;
    } else if (marker && !(marker[2][0] === '`' && marker[3].includes('`'))) fence = marker[2];
    else kept.push(line);
  }
  // An unclosed fence would hide the rest of the page from this check.
  if (fence) throw new Error('Unclosed code fence');
  const text = kept.join('\n');
  if (text.includes('\\`')) throw new Error('Escaped backtick');
  return text.replace(/(?<!`)(`+)(?!`)[^\n|]*?(?<!`)\1(?!`)/g, '');
}

function safe(rel, raw) {
  let text;
  try { text = prose(raw); } catch (e) { throw new Error(`${e.message}: ${rel}`); }
  if (/<[A-Za-z!\/?]/.test(text)) throw new Error(`Raw HTML or autolink not allowed: ${rel}`);
  if (/\]:/.test(text)) throw new Error(`Reference link definitions are not allowed: ${rel}`);
  for (const [, url, next] of text.matchAll(/\]\([ \t]*([^\s)]*)([\s\S]?)/g)) {
    if (!url && next !== ')') throw new Error(`Link destination must start on the same line: ${rel}`);
    const head = url.split(/[/?#]/)[0];
    if (head.includes('&') || (head.includes(':') && !/^(https?|mailto):/i.test(url))) throw new Error(`Unsafe link: ${rel}`);
  }
}

const slugs = new Set();
const outputs = new Map();
const sidebar = ['# Documentation'];
for (const file of walk(source)) {
  const rel = relative(source, file).split(sep).join('/');
  if (!/^([a-z0-9][a-z0-9-]*\/)*[a-z0-9][a-z0-9-]*\.md$/.test(rel)) throw new Error(`Unsupported file in docs/manual: ${rel}`);
  const info = lstatSync(file);
  if (info.size > limit) throw new Error(`File too large: ${rel}`);
  if (info.nlink > 1) throw new Error(`Hard link not allowed: ${rel}`);
  const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  // A renderer treats a lone carriage return as a line ending; this check splits on line feeds only.
  if (raw.includes('\r')) throw new Error(`Lone carriage return: ${rel}`);
  const match = raw.match(/^# ([^\n]+)\n/);
  if (!match) throw new Error(`Missing H1: ${rel}`);
  const title = match[1];
  if (/[\[\]|<>]/.test(title)) throw new Error(`Unsafe title: ${rel}`);
  safe(rel, raw);
  const wiki = rel === 'index.md' ? 'Home' : rel.slice(0, -3).split('/').join('-');
  if (slugs.has(wiki.toLowerCase())) throw new Error(`Wiki slug collision: ${wiki}`);
  slugs.add(wiki.toLowerCase());
  const body = raw.slice(match[0].length).trim();
  outputs.set(resolve(root, `site/src/content/docs/${rel}`), `---\ntitle: ${JSON.stringify(title)}\n---\n\n${body}\n`);
  outputs.set(resolve(root, `wiki/${wiki}.md`), raw);
  sidebar.push(`- [[${title}|${wiki}]]`);
}
outputs.set(resolve(root, 'wiki/_Sidebar.md'), sidebar.join('\n') + '\n');

// Validate every existing and intended target before the first write.
for (const dir of generated) {
  if (!stat(contained(dir))) continue;
  for (const file of walk(dir)) if (!outputs.has(file)) throw new Error(`Unexpected file in generated output (remove after review): ${name(file)}`);
}
for (const target of outputs.keys()) {
  contained(target);
  const s = stat(target);
  if (s && !s.isFile()) throw new Error(`Output target is not a regular file: ${name(target)}`);
  for (let dir = dirname(target); dir !== root; dir = dirname(dir)) {
    const d = stat(dir);
    if (d && !d.isDirectory()) throw new Error(`Output parent is not a directory: ${name(dir)}`);
  }
}

if (check) {
  for (const [target, value] of outputs) {
    if (!stat(target) || readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== value) throw new Error(`Stale docs: ${name(target)}`);
  }
} else {
  // Stage all files, then rename. A failed staging write leaves outputs untouched; a failure while renaming can
  // leave some pages updated, and running again repairs them. Renaming never writes through a link.
  const staged = [];
  try {
    for (const [target, value] of outputs) {
      mkdirSync(dirname(target), { recursive: true });
      const temp = `${target}.${process.pid}.tmp`;
      writeFileSync(temp, value, { flag: 'wx' });
      staged.push([temp, target]);
    }
    for (const [temp, target] of staged) renameSync(temp, target);
  } finally {
    for (const [temp] of staged) rmSync(temp, { force: true });
  }
}
console.log(`${check ? 'Verified' : 'Generated'} ${slugs.size} canonical site/wiki pages and sidebar. Draft content only.`);
