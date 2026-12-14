import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const source = resolve(root, 'docs/manual');
const check = process.argv.includes('--check');
const walk = d => readdirSync(d, { withFileTypes: true }).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e => e.isDirectory() ? walk(resolve(d,e.name)) : [resolve(d,e.name)]);
const files = walk(source).filter(f=>f.endsWith('.md'));
const names = new Set();
const expected = new Set();
const sidebar = ['# Documentation'];
function out(path, value) {
  const target=resolve(root,path); expected.add(target);
  if (check) {
    if (!existsSync(target) || readFileSync(target,'utf8') !== value) throw new Error(`Stale docs: ${path}`);
  } else { mkdirSync(dirname(target),{recursive:true}); writeFileSync(target,value); }
}
for (const file of files) {
  const rel=relative(source,file).split(sep).join('/');
  const raw=readFileSync(file,'utf8');
  const match=raw.match(/^# ([^\n]+)\n/); if (!match) throw new Error(`Missing H1: ${rel}`);
  const title=match[1];
  const wiki=rel==='index.md'?'Home':rel.slice(0,-3).split('/').join('-');
  if (names.has(wiki)) throw new Error(`Wiki slug collision: ${wiki}`); names.add(wiki);
  const body=raw.slice(match[0].length).trim();
  out(`site/src/content/docs/${rel}`,`---\ntitle: ${JSON.stringify(title)}\n---\n\n${body}\n`);
  out(`wiki/${wiki}.md`,raw);
  sidebar.push(`- [[${title}|${wiki}]]`);
}
out('wiki/_Sidebar.md',sidebar.join('\n')+'\n');
for (const dir of ['site/src/content/docs','wiki']) {
  for (const f of walk(resolve(root,dir))) if(f.endsWith('.md') && !expected.has(f)) throw new Error(`Unexpected generated Markdown (remove after review): ${f}`);
}
console.log(`${check?'Verified':'Generated'} ${files.length} canonical site/wiki pages and sidebar. Draft content only.`);
