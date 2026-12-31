// Readers for the canonical agent and skill definitions, shared by the gate and the catalog generator.
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

export const readText = (root, path) => readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');

export function frontmatter(root, path) {
  const parts = readText(root, path).split(/^---$/m);
  if (parts.length < 3 || parts[0] !== '') throw new Error(`Invalid frontmatter: ${path}`);
  return parts[1].split('\n').filter(Boolean);
}

const unquote = value => value.replace(/^"(.*)"$/, '$1');

// Strict: unknown keys, duplicate keys and stray lines are errors.
function parse(root, path, keys) {
  const fields = {};
  const skills = [];
  let list = false;
  for (const line of frontmatter(root, path)) {
    const item = line.match(/^  - ([a-z0-9-]+)$/);
    if (item && list) { skills.push(item[1]); continue; }
    const pair = line.match(/^([a-z-]+):(?: (.+))?$/);
    if (!pair || !keys.includes(pair[1]) || pair[1] in fields) throw new Error(`Unexpected or duplicate frontmatter in ${path}: ${line}`);
    fields[pair[1]] = unquote(pair[2] ?? '');
    list = pair[1] === 'skills';
  }
  return { ...fields, skills };
}

const byName = (a, b) => (a < b ? -1 : 1);

export const agentNames = root => readdirSync(resolve(root, '.claude/agents')).filter(x => x.endsWith('.md')).map(x => x.slice(0, -3)).sort(byName);
export const skillNames = root => readdirSync(resolve(root, '.claude/skills'), { withFileTypes: true })
  .filter(x => x.isDirectory() && !x.name.startsWith('speckit-')).map(x => x.name).sort(byName);
export const readAgent = (root, name) => parse(root, `.claude/agents/${name}.md`, ['name', 'description', 'model', 'tools', 'skills']);
export const readSkill = (root, name) => parse(root, `.claude/skills/${name}/SKILL.md`, ['name', 'description']);
