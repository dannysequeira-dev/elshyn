// Structural and consistency gate. It detects drift; it is not a security boundary and tests no engine behavior.
import { existsSync, readFileSync, readdirSync, lstatSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { agentNames, skillNames, readAgent, readSkill, readText } from './lib/definitions.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = p => readText(root, p);
const json = p => JSON.parse(read(p));
const has = p => existsSync(resolve(root, p));
const sha = data => createHash('sha256').update(data).digest('hex');
const assert = (value, message) => { if (!value) throw new Error(message); };
const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
const walk = d => !has(d) ? [] : readdirSync(resolve(root, d), { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]);
const run = script => spawnSync(process.execPath, [script, '--check'], { cwd: root, stdio: 'inherit' }).status === 0;

const required = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'SECURITY.md', 'LICENSE', 'NOTICE', 'DCO', 'THIRD_PARTY_NOTICES.md', 'Cargo.lock', 'pnpm-lock.yaml', '.node-version', 'deny.toml', '.gitleaks.toml', '.gitleaksignore', '.github/workflows/ci.yml', 'docs/brand-policy.md', 'docs/engineering/ci.md', 'docs/engineering/tools.json', 'specs/001-foundation/approvals/README.md', 'scripts/check-all.mjs', 'scripts/check-supply-chain.mjs', 'scripts/check-quality.mjs', 'scripts/lib/tools.mjs', 'Cargo.toml', 'rust-toolchain.toml', 'pnpm-workspace.yaml',
  ...['constitution', 'architecture', 'product-scope', 'api-contract', 'conformance', 'performance', 'threat-model', 'brand', 'governance', 'platform-support', 'documentation', 'release-policy', 'agent-workflow', 'cli'].map(n => `docs/${n}.md`),
  'docs/adr/README.md', 'docs/adr/0010-web-first-scope.md', 'docs/release-matrix.json',
  ...['setup', 'quality', 'first-session', 'model-routing', 'toolchain', 'permissions', 'secret-scanning'].map(n => `docs/engineering/${n}.md`),
  ...['agent-catalog.md', 'agent-models.json', 'speckit-integrity.json', 'reviewed-fixtures.json'].map(n => `docs/engineering/${n}`),
  ...['spec', 'plan', 'tasks', 'c1-requirements'].map(n => `specs/001-foundation/${n}.md`), 'specs/001-foundation/checklists/approval.md',
  'crates/core/src/lib.rs', 'crates/wasm/src/lib.rs', 'packages/web/src/index.ts', 'brand/logos/approved-dark.svg', 'brand/logos/lockup-dark.svg', 'brand/logos/lockup-light.svg', 'brand/tokens/brand.tokens.json', 'site/astro.config.mjs', 'site/src/content.config.ts', '.claude/settings.json'];
for (const p of required) assert(has(p), `Missing ${p}`);
for (const p of ['package.json', 'packages/web/package.json']) {
  const m = json(p);
  assert(m.private === true, `Private required: ${p}`);
  assert(!['dependencies', 'peerDependencies', 'optionalDependencies'].some(k => Object.keys(m[k] ?? {}).length), `Unexpected runtime dependencies: ${p}`);
}

// Exact pins
assert(/^channel = "\d+\.\d+\.\d+"$/m.test(read('rust-toolchain.toml')), 'Rust toolchain must be an exact version');
assert(/^\d+\.\d+\.\d+\n$/.test(read('.node-version')), 'Node version must be exact');
const manifestPackage = json('package.json');
assert(/^pnpm@\d+\.\d+\.\d+\+sha512\.[0-9a-f]{128}$/.test(manifestPackage.packageManager), 'packageManager must pin pnpm with a hash');
for (const [name, version] of Object.entries(manifestPackage.devDependencies ?? {})) assert(/^\d+\.\d+\.\d+$/.test(version), `Development dependency must be exact: ${name}`);
for (const [name, spec] of Object.entries(json('docs/engineering/tools.json'))) {
  for (const platform of ['win32-x64', 'linux-x64']) assert(spec[platform]?.url.startsWith('https://github.com/') && /^[0-9a-f]{64}$/.test(spec[platform].sha256), `Unpinned tool: ${name} ${platform}`);
}
assert(manifestPackage.packageManager.startsWith(`pnpm@${json('docs/engineering/tools.json').pnpm.version}+`), 'pnpm versions differ between package.json and tools.json');
// Scanner and dependency policy: any allowlist, exception or extra license is a reviewed gate change.
const settingsOnly = path => read(path).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')).join('\n');
assert(settingsOnly('.gitleaks.toml') === 'title = "elshyn"\n[extend]\nuseDefault = true', 'Scanner configuration changed');
assert(sha(settingsOnly('deny.toml')) === 'c3048f0686fc23907509ed7b61ced2a2136fa98f4376aab0b3315966efe6dadc', 'Dependency policy changed');
const workspaceSettings = read('pnpm-workspace.yaml').split('\n');
for (const line of ['minimumReleaseAge: 20160', 'minimumReleaseAgeStrict: true', 'minimumReleaseAgeIgnoreMissingTime: false', 'strictDepBuilds: true', 'allowBuilds: {}', 'blockExoticSubdeps: true']) assert(workspaceSettings.includes(line), `Missing pnpm policy: ${line}`);

// Release scope. The matrix is canonical; the numbers below are the approved invariants.
const m = json('docs/release-matrix.json');
assert(m.release === '1.0.0' && m.status === 'proposed-not-tested', 'Unexpected release status');
const featureIds = Array.from({ length: 13 }, (_, i) => `F${String(i + 1).padStart(2, '0')}`);
const targetIds = ['rust', 'c-abi', 'web', 'react', 'vue', 'svelte', 'angular'];
const deferredIds = ['react-native', 'flutter', 'kotlin', 'swift'];
assert(same(m.features.map(x => x.id), featureIds), 'Feature matrix incomplete');
for (const f of m.features) {
  assert(f.status === 'pending' && ['name', 'acceptance', 'checkpoint', 'owner', 'acceptance_criteria', 'test_family', 'evidence_required'].every(k => typeof f[k] === 'string' && f[k]), `Invalid feature row: ${f.id}`);
}
assert(same(m.platforms.map(x => x.id), targetIds), 'Target matrix incomplete');
assert(same((m.deferred_targets ?? []).map(x => x.id), deferredIds), 'Deferred target list changed');
const supportKinds = Object.keys(m.support_dimensions ?? {});
for (const t of m.platforms) {
  assert(t.status === 'pending', `Unexpected evidence status: ${t.id}`);
  assert(t.scope && t.distribution, `Target without scope or distribution: ${t.id}`);
  assert(same(Object.keys(t.feature_mapping ?? {}), featureIds) && Object.values(t.feature_mapping).every(v => ['required-within-declared-host', 'caller-supplied-host-signal/executor', 'project-level'].includes(v)), `Incomplete feature mapping: ${t.id}`);
  assert(['contract-fixtures', 'lifecycle-cancellation', 'overload-and-bounds', 'feature-capabilities', 'packaging-clean-install', 'runnable-example', 'documentation', 'benchmark-evidence', 'platform-compatibility'].every(e => t.evidence?.includes(e)), `Incomplete target evidence: ${t.id}`);
  assert(t.support_kinds?.length && t.support_kinds.every(k => supportKinds.includes(k) && k !== 'native-mobile-sdk'), `Invalid support kind: ${t.id}`);
  assert(has(`docs/manual/adapters/${t.id}.md`), `Missing guide: ${t.id}`);
  assert(has(`examples/${t.id}/README.md`), `Missing example scaffold: ${t.id}`);
}
for (const id of deferredIds) assert(!has(`docs/manual/adapters/${id}.md`), `Deferred target published as 1.0.0 guide: ${id}`);
assert(m.web_backend?.engine === 'wasm' && m.web_backend?.fallback === 'none', 'Web engine must be WASM with no fallback engine');

const cli = (m.deliverables ?? []).find(d => d.id === 'cli');
assert(cli && cli.command === 'elshyn' && cli.distribution && cli.scope && same(cli.features, ['F09', 'F12']), 'CLI deliverable incomplete');
assert(['command-tests', 'packaging-clean-install', 'runtime-independence', 'documentation'].every(e => cli.evidence?.includes(e)), 'CLI distribution evidence incomplete');
const tasks = read('specs/001-foundation/tasks.md').split('\n');
assert(cli.checkpoint === 'C7/C9' && ['C7', 'C9'].every(c => tasks.some(l => new RegExp(`^- \\[.\\] ${c}:`).test(l) && l.includes('CLI'))), 'CLI checkpoint mismatch');
assert(!/^adaptive /m.test(read('docs/cli.md')) && /^elshyn doctor/m.test(read('docs/cli.md')), 'CLI command name must be elshyn');

const evidence = ['approved-scope-adr-contracts', 'all-required-feature-tests', 'all-platform-checks', 'cross-language-replay', 'ffi-safety-review', 'browser-tests', 'reproducible-benchmarks', 'performance-and-size-budgets-met', 'dependency-and-license-audit', 'security-review', 'locked-reproducible-builds', 'package-installation', 'cli-clean-install', 'api-reference-coverage', 'docs-site-and-wiki-parity', 'link-checks', 'final-branding-license-contacts', 'artifact-manifest', 'sbom', 'checksums', 'provenance', 'release-notes', 'maintainer-release-approval'];
assert(same(m.required_release_evidence, evidence), 'Release evidence list differs from the required set');
const policyIds = [...read('docs/release-policy.md').matchAll(/^- `([a-z-]+)`/gm)].map(x => x[1]);
assert(same(policyIds, evidence), 'Release policy evidence list differs from the matrix');

// Traceability: matrix <-> spec, product scope, platform support, conformance, plan, tasks
const acs = [...read('specs/001-foundation/spec.md').matchAll(/^- (AC\d{2}):/gm)].map(x => x[1]);
assert(same(acs, Array.from({ length: 10 }, (_, i) => `AC${String(i + 1).padStart(2, '0')}`)), 'Acceptance criteria must be AC01-AC10');
for (const ac of acs) assert(m.features.some(f => f.acceptance_criteria.split('/').includes(ac)), `Acceptance criterion traced to no feature: ${ac}`);
const rows = (path, pattern) => read(path).split('\n').filter(l => pattern.test(l)).map(l => l.split('|').slice(1, -1).map(c => c.trim()));
const conformance = rows('docs/conformance.md', /^\| F\d{2} \|/);
const scope = rows('docs/product-scope.md', /^\| F\d{2} \|/);
assert(conformance.length === 13 && scope.length === 13, 'Feature tables incomplete');
for (const f of m.features) {
  for (const ac of f.acceptance_criteria.split('/')) assert(acs.includes(ac), `Unknown acceptance criterion ${ac} for ${f.id}`);
  const row = conformance.find(r => r[0] === f.id);
  assert(JSON.stringify(row) === JSON.stringify([f.id, f.checkpoint, f.acceptance_criteria, f.test_family, f.evidence_required]), `Conformance mismatch: ${f.id}`);
  assert(JSON.stringify(scope.find(r => r[0] === f.id)) === JSON.stringify([f.id, f.name, f.acceptance]), `Product scope mismatch: ${f.id}`);
}
const support = read('docs/platform-support.md');
for (const t of m.platforms) assert(support.includes(`| ${t.name} | ${t.scope} | ${t.distribution} | ${t.host} |`), `Platform support mismatch: ${t.id}`);
for (const t of m.platforms) assert(read(`docs/manual/adapters/${t.id}.md`).includes(t.host), `Adapter guide differs from the matrix: ${t.id}`);

assert(support.includes(`(\`${cli.command}\`), ${cli.scope}, via ${cli.distribution}.`), 'Platform support mismatch: cli');

const num = id => Number(id.slice(1));
const mentioned = text => {
  const ids = new Set();
  for (const [, a, b] of text.matchAll(/\b(F\d{2})(?:-(F\d{2}))?/g)) for (let n = num(a); n <= num(b ?? a); n++) ids.add(featureIds[n - 1]);
  return ids;
};
const planSections = Object.fromEntries(read('specs/001-foundation/plan.md').split(/^## /m).slice(1).map(s => [s.match(/^C\d/)?.[0], s]));
const taskLines = Object.fromEntries(read('specs/001-foundation/tasks.md').split('\n').map(l => [l.match(/^- (?:\[.\] )?(C\d):/)?.[1], l]).filter(([c]) => c));
for (const [label, sections] of [['plan', planSections], ['tasks', taskLines]]) {
  for (let n = 0; n <= 9; n++) assert(sections[`C${n}`], `Missing checkpoint C${n} in ${label}`);
  for (const f of m.features) {
    const checkpoints = f.checkpoint.split('/');
    for (const c of checkpoints) {
      assert(/^C[0-9]$/.test(c) && c !== 'C6', `Invalid checkpoint ${c} for ${f.id}`);
      assert(mentioned(sections[c]).has(f.id), `${label} ${c} does not mention ${f.id}`);
    }
    // C8 and C9 audit everything, so only C0-C7 are checked in reverse.
    for (let n = 0; n <= 7; n++) assert(!mentioned(sections[`C${n}`]).has(f.id) || checkpoints.includes(`C${n}`), `${label} C${n} mentions ${f.id} outside its matrix checkpoints`);
  }
}
assert(read('.specify/memory/constitution.md') === read('docs/constitution.md'), 'Constitution mirror differs');

// Agents, skills and model routing
const skills = skillNames(root);
assert(skills.length === 21, 'Unexpected project skill inventory');
const deferredSkills = ['native-mobile-hosts', 'cross-platform-mobile'];
for (const s of deferredSkills) assert(skills.includes(s), `Missing deferred skill: ${s}`);
for (const s of skills) {
  const skill = readSkill(root, s);
  assert(skill.name === s && skill.description, `Invalid skill: ${s}`);
  assert(deferredSkills.includes(s) === skill.description.startsWith('DEFERRED '), `Deferred marking wrong: ${s}`);
}
const agents = agentNames(root);
const models = json('docs/engineering/agent-models.json');
assert(agents.length === 20, 'Unexpected agent inventory');
assert(same(agents, Object.keys(models)), 'Agent files and model matrix differ');
const critical = ['architect', 'architecture-reviewer', 'security-reviewer', 'release-auditor'];
const scouts = ['repo-scout', 'evidence-scout'];
const readOnly = [...critical, ...scouts, 'dependency-reviewer'];
const deferredAgents = ['android-engineer', 'ios-engineer', 'react-native-engineer', 'flutter-engineer'];
for (const name of [...readOnly, ...deferredAgents]) assert(agents.includes(name), `Missing agent: ${name}`);
for (const name of agents) {
  const a = readAgent(root, name);
  assert(a.name === name && a.description && a.tools, `Incomplete agent: ${name}`);
  assert(['opus', 'sonnet', 'haiku'].includes(models[name]) && a.model === models[name], `Agent model mismatch: ${name}`);
  assert((a.model === 'opus') === critical.includes(name) && (a.model === 'haiku') === scouts.includes(name), `Invalid model routing: ${name}`);
  assert(readOnly.includes(name) === (a.tools === 'Read, Grep, Glob'), `Unexpected tool set: ${name}`);
  for (const s of a.skills) assert(skills.includes(s), `Unknown skill ${s} in ${name}`);
  assert(deferredAgents.includes(name) === a.description.startsWith('DEFERRED '), `Deferred marking wrong: ${name}`);
}
assert(run('scripts/sync-agents.mjs'), 'Agent catalog parity failed');

// Spec Kit integrity
const manifest = json('docs/engineering/speckit-integrity.json');
assert(manifest.commit === '5e688358d1b016b4ea9ff0c06d463e0a526bdecf', 'Spec Kit commit changed');
const stable = text => text.replace(/("(?:installed_at|updated_at)": )"[^"]*"/g, '$1"<time>"').replace(/("here": )(true|false)/, '$1"<here>"');
const local = manifest.local_differences.map(d => { assert(d.path && d.reason, 'Invalid local difference'); return d.path; });
assert(same(local, ['.specify/memory/constitution.md']), 'Unapproved local difference');
const vendored = [...walk('.specify'), ...readdirSync(resolve(root, '.claude/skills')).filter(s => s.startsWith('speckit-')).flatMap(s => walk(`.claude/skills/${s}`))]
  .filter(p => !local.includes(p) && p !== '.specify/feature.json');
for (const p of vendored) assert(manifest.files[p], `Unlisted Spec Kit file: ${p}`);
const notices = read('THIRD_PARTY_NOTICES.md');
for (const [p, entry] of Object.entries(manifest.files)) {
  assert(['upstream-identical', 'rendered', 'generated'].includes(entry.category), `Invalid category: ${p}`);
  assert(has(p), `Missing Spec Kit file: ${p}`);
  const text = read(p);
  assert(sha(entry.volatile_fields_ignored ? stable(text) : text) === entry.sha256, `Spec Kit file changed: ${p}`);
  assert(notices.includes(`- \`${p}\``), `Spec Kit file missing from third-party notices: ${p}`);
}
const license = notices.match(/```text\n([\s\S]*?)\n```/)?.[1];
assert(notices.includes(manifest.commit) && license && sha(license.trim()) === manifest.license_sha256, 'Spec Kit license notice changed');
for (const p of ['.specify/extensions', '.specify/extensions.yml', '.specify/presets', '.specify/templates/overrides', '.mcp.json']) assert(!has(p), `Unapproved extension surface: ${p}`);

// Project settings (read only)
const settings = json('.claude/settings.json');
assert(!settings.permissions?.allow?.length, 'Unexpected pre-approved permissions');
// Exact keys: hooks, statusLine, credential helpers, env and MCP settings can all run commands or widen access.
assert(Object.keys(settings).every(k => k === 'permissions') && Object.keys(settings.permissions ?? {}).every(k => ['defaultMode', 'deny', 'disableAutoMode', 'disableBypassPermissionsMode'].includes(k)) && settings.permissions?.defaultMode === 'default', 'Unexpected settings change');
for (const p of ['.claude/commands', '.claude/hooks', '.claude/output-styles']) assert(!has(p), `Unapproved extension surface: ${p}`);
// Maintainer-only operations, denied in both shells.
const publish = ['git push', 'git -C * push', 'git -c * push', 'git send-pack', 'git merge', 'git tag', 'gh pr merge', 'gh release', 'gh repo', 'gh api', 'gh auth', 'gh secret', 'gh workflow', 'npm publish', 'npm * publish', 'npm unpublish', 'npm dist-tag', 'npm deprecate', 'npm owner', 'npm adduser', 'npm login', 'npm token', 'pnpm publish', 'pnpm -r publish', 'pnpm * publish', 'pnpm login', 'yarn npm publish', 'wasm-pack publish', 'cargo publish', 'cargo yank', 'cargo owner', 'cargo login', 'dart pub publish', 'flutter pub publish', 'twine upload'];
const denied = settings.permissions.deny ?? [];
for (const c of publish) for (const shell of ['Bash', 'PowerShell']) assert(denied.includes(`${shell}(${c} *)`), `Missing deny rule: ${shell}(${c} *)`);
const protectedRules = ['Edit(/.claude/settings.json)', 'Edit(/.claude/settings.local.json)', 'Edit(/specs/001-foundation/approvals/**)', 'Edit(/docs/engineering/reviewed-fixtures.json)', 'Edit(/brand/**)', 'Edit(/docs/brand.md)', 'Edit(/LICENSE)', 'Skill(speckit-implement)', 'Skill(speckit-converge)', 'Agent(android-engineer)', 'Agent(ios-engineer)', 'Agent(react-native-engineer)', 'Agent(flutter-engineer)'];
for (const rule of protectedRules) assert(denied.includes(rule), `Missing deny rule: ${rule}`);
assert(settings.permissions.disableBypassPermissionsMode === 'disable' && settings.permissions.disableAutoMode === 'disable', 'Auto and bypass modes must be disabled');

// Workflows: validation only, pinned, read-only.
for (const file of walk('.github/workflows')) {
  // Comment lines are not configuration.
  const text = read(file).replace(/^[ \t]*#.*$/gm, '');
  const uses = [...text.matchAll(/^[ \t-]*uses:[ \t]*(.+)$/gm)].map(x => x[1]);
  for (const use of uses) assert(/^[\w.-]+\/[\w./-]+@[0-9a-f]{40}(\s+#.*)?$/.test(use), `Action not pinned to a commit: ${file}: ${use}`);
  assert(/^permissions:\n {2}contents: read\n(?! )/m.test(text) && text.match(/^[ \t]*permissions:/gm).length === 1 && !/:[ \t]*write\b|write-all/.test(text), `Workflow permissions must be read-only: ${file}`);
  assert(!/pull_request_target|workflow_run|secrets\b|github\.event\.|github\.head_ref|self-hosted|id-token/.test(text), `Forbidden workflow feature: ${file}`);
  assert(!/\b(npm|pnpm|cargo)\s[^\n]*publish|gh release|git push/.test(text), `Workflow must not publish: ${file}`);
  const checkouts = uses.filter(u => u.startsWith('actions/checkout@')).length;
  assert((text.match(/persist-credentials: false/g) ?? []).length >= checkouts, `Checkout must not persist credentials: ${file}`);
}

// Checkpoint approvals are maintainer-written; the gate only checks that a record is complete and reachable.
for (const file of walk('specs/001-foundation/approvals').filter(p => p.endsWith('.json'))) {
  const record = json(file);
  assert(file.endsWith(`/${record.checkpoint}.json`) && /^C[0-9]$/.test(record.checkpoint) && /^[0-9a-f]{40}$/.test(record.commit) && record.decision === 'approved' && record.approvedBy && /^\d{4}-\d{2}-\d{2}$/.test(record.date) && ['scope', 'paths', 'reviews'].every(k => Array.isArray(record[k]) && record[k].length), `Incomplete approval record: ${file}`);
  for (const review of record.reviews) assert(has(review), `Approval record names a missing review: ${review}`);
  assert(spawnSync('git', ['merge-base', '--is-ancestor', record.commit, 'HEAD'], { cwd: root }).status === 0, `Approval record names a commit outside this branch: ${file}`);
}

// Key material in tracked and untracked files. Only paths are reported, never matched values.
const git = has('.git') ? spawnSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 32e6 }) : null;
assert(!git || git.status === 0, 'git ls-files failed');
const files = git ? git.stdout.split('\0').filter(Boolean) : walk('.').map(p => p.slice(2));
const fixtures = json('docs/engineering/reviewed-fixtures.json').files;
for (const f of fixtures) assert(f.path && /^[0-9a-f]{64}$/.test(f.sha256) && f.reason && f.approvedBy, 'Fixture entry needs path, sha256, reason and approvedBy');
const keyName = /(^|\/)(id_(rsa|dsa|ecdsa|ed25519)(_sk)?|\.netrc|_netrc|\.git-credentials|\.pypirc|\.pgpass|\.envrc|(pub-)?credentials\.json|key\.properties|local\.properties|secring\.gpg|[^/]*service-account[^/]*\.json)$|(^|\/)\.(aws|cargo)\/credentials(\.toml)?$|(^|\/)\.env(\.(?!example$)(?!.*\.example$)[^/]*)?$|[^/]\.env$|\.(pem|key|p8|p12|pfx|jks|keystore|ppk|kdbx|mobileprovision)$/i;
const secret = /-----BEGIN [A-Z ]*PRIVATE KEY( BLOCK)?-----|\b(AKIA|ASIA)[0-9A-Z]{16}\b|\bgh[pousr]_[A-Za-z0-9]{36}|\bgithub_pat_[A-Za-z0-9_]{50}|\bnpm_[A-Za-z0-9]{36}|\bpypi-AgE[A-Za-z0-9_-]{20}|\bsk-ant-[A-Za-z0-9_-]{20}/;
// Every credential line must be exactly an environment placeholder.
// npm also ends lines at a lone carriage return and strips quotes from keys.
const npmrcLiteral = text => text.split(/[\r\n]+/).some(line => {
  // ini treats ; and # as comments only at the start of a line; a registry path may contain them.
  const found = !/^\s*[;#]/.test(line) && line.match(/^([^=]*)=(.*)$/);
  return found && /(^|:)(_authToken|_auth|_password|username|certfile|keyfile)$/.test(found[1].replace(/["'\s]/g, ''))
    && !/^\s*\$\{[A-Z_]+\}\s*$/.test(found[2]);
});
for (const p of files) {
  if (!has(p) || lstatSync(resolve(root, p)).isDirectory()) continue;
  const data = readFileSync(resolve(root, p));
  const text = data.toString('latin1');
  const suspicious = keyName.test(p) || secret.test(text) || (/(^|\/)\.npmrc(\.example)?$/.test(p) && npmrcLiteral(text));
  if (suspicious) assert(fixtures.some(f => f.path === p && f.sha256 === sha(data)), `Possible key material: ${p}`);
}

assert(run('scripts/sync-docs.mjs'), 'Documentation parity failed');
if (process.argv.includes('--with-speckit')) {
  for (const name of ['constitution', 'specify', 'clarify', 'plan', 'checklist', 'tasks', 'analyze', 'implement', 'converge']) assert(has(`.claude/skills/speckit-${name}/SKILL.md`), `Missing upstream skill: speckit-${name}`);
  console.log('Spec Kit core skills present; CLI execution and discovery not tested by this gate.');
}
const count = model => Object.values(models).filter(x => x === model).length;
console.log(`Model routing verified: ${count('opus')} Opus, ${count('sonnet')} Sonnet, ${count('haiku')} Haiku definitions (runtime selection not tested).`);
console.log(`Foundation verified: ${required.length} required paths, ${m.features.length} proposed features, ${m.platforms.length} proposed targets, ${Object.keys(manifest.files).length} Spec Kit files, ${skills.length} project skills, ${agents.length} agents. No engine behavior tested.`);
