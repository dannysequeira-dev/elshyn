// Secret scanning, dependency licenses and advisories, and workflow linting with pinned tools.
// Secret values are never printed: every scanner call uses --redact.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tool } from './lib/tools.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const fail = message => { console.error(message); process.exit(1); };
const capture = (cmd, args, cwd = root) => {
  const result = spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 64e6 });
  if (result.error) throw result.error;
  return result;
};
const run = (label, cmd, args, cwd = root) => {
  console.log(`\n> ${label}`);
  const result = spawnSync(cmd, args, { cwd, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) fail(`${label} failed with exit ${result.status}`);
};

const gitleaks = await tool('gitleaks');
// Every scan uses the pinned repository configuration, never GITLEAKS_CONFIG from the environment.
const common = ['--redact', '--no-banner', '--ignore-gitleaks-allow', '--exit-code', '1', '--config', join(root, '.gitleaks.toml')];
const temp = mkdtempSync(join(tmpdir(), 'elshyn-secrets-'));
try {
  // Self-test with a random token generated here and never stored in the repository.
  const token = `ghp_${randomBytes(48).toString('base64').replace(/[^A-Za-z0-9]/g, '').slice(0, 36)}`;
  const probe = (name, content) => {
    const dir = join(temp, name);
    mkdirSync(dir);
    writeFileSync(join(dir, 'probe.txt'), content);
    // The probes use the same configuration as the real scans, so weakening it fails the self-test.
    const result = capture(gitleaks, ['dir', ...common, '--verbose', dir]);
    if (`${result.stdout}${result.stderr}`.includes(token)) fail('Scanner output exposed the value');
    return result.status === 1;
  };
  if (!probe('plain', `token = "${token}"\n`)) fail('Scanner self-test: plain token not detected');
  if (!probe('allow', `token = "${token}" # gitleaks:allow\n`)) fail('Scanner self-test: inline allow comment honored');
  console.log('Scanner self-test passed: plain token detected, inline allow comments ignored, value redacted.');
  const encoded = Buffer.from(`token = "${token}"\n`);
  if (!probe('base64', encoded.toString('base64'))) fail('Scanner self-test: base64 token not detected');
  // Reported, not required: this documents what the scanner does not see.
  console.log(`Known-limit probe, UTF-16: ${probe('utf16', Buffer.from(`﻿token = "${token}"\n`, 'utf16le')) ? 'detected' : 'NOT detected'}`);

  // Tracked and untracked files as they are on disk, without ignored build folders.
  const listed = capture('git', ['ls-files', '-co', '--exclude-standard', '-z']);
  if (listed.status !== 0) fail('git ls-files failed');
  const tree = join(temp, 'tree');
  for (const path of listed.stdout.split('\0').filter(Boolean)) {
    if (!existsSync(resolve(root, path))) continue;
    mkdirSync(dirname(join(tree, path)), { recursive: true });
    copyFileSync(resolve(root, path), join(tree, path));
  }
  run('secret scan: working tree', gitleaks, ['dir', ...common, '.'], tree);
  run('secret scan: staged changes', gitleaks, ['git', ...common, '--staged', '.']);
  run('secret scan: history, all refs', gitleaks, ['git', ...common, '--log-opts=--all', '.']);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
// Only commit-bound fingerprints are accepted: they apply to one line of history, never to current files.
const ignored = readFileSync(join(root, '.gitleaksignore'), 'utf8').split(/\r?\n/).filter(line => line && !line.startsWith('#'));
if (!ignored.every(line => /^[0-9a-f]{40}:[^:]+:[a-z0-9-]+:\d+$/.test(line))) fail('.gitleaksignore holds an entry that is not commit-bound');

// Licenses, advisories, bans and sources. deny.toml holds the one license allowlist.
run('cargo-deny', await tool('cargo-deny'), ['--locked', 'check']);
const allowed = [...readFileSync(join(root, 'deny.toml'), 'utf8').match(/^allow = \[([\s\S]*?)\]/m)[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
const pnpm = await tool('pnpm');
const licenses = capture(pnpm, ['licenses', 'list', '--json']);
if (licenses.status !== 0) fail(`pnpm licenses failed: ${licenses.stderr}`);
const found = Object.entries(JSON.parse(licenses.stdout));
if (!found.length) fail('No npm licenses listed; run pnpm install --frozen-lockfile first');
for (const [license, packages] of found) {
  if (!allowed.includes(license)) fail(`License not allowed: ${license} (${packages.map(p => p.name).join(', ')})`);
  console.log(`npm license ${license}: ${packages.map(p => `${p.name}@${p.versions.join(',')}`).join(', ')}`);
}
run('pnpm audit', pnpm, ['audit', '--audit-level', 'low']);
run('actionlint', await tool('actionlint'), ['-color']);
console.log('\nSupply-chain checks passed.');
