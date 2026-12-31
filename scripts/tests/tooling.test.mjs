// Positive and negative tests of the foundation gate and sync scripts, each on an isolated temporary copy.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { appendFileSync, cpSync, existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../..', import.meta.url));
let workspace, template, count = 0;

before(() => {
  workspace = mkdtempSync(join(tmpdir(), 'elshyn-tooling-'));
  template = join(workspace, 'template');
  const list = spawnSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: source, encoding: 'utf8', maxBuffer: 32e6 });
  assert.equal(list.status, 0, list.stderr);
  for (const file of list.stdout.split('\0').filter(Boolean)) {
    if (!existsSync(join(source, file))) continue;
    mkdirSync(dirname(join(template, file)), { recursive: true });
    cpSync(join(source, file), join(template, file));
  }
});
after(() => rmSync(workspace, { recursive: true, force: true }));

function copy() {
  const dir = join(workspace, `case-${++count}`);
  cpSync(template, dir, { recursive: true });
  const path = p => join(dir, p);
  const read = p => readFileSync(path(p), 'utf8').replace(/\r\n/g, '\n');
  const write = (p, data) => { mkdirSync(dirname(path(p)), { recursive: true }); writeFileSync(path(p), data); };
  return {
    dir, path, read, write,
    replace(p, from, to) { const text = read(p); assert.ok(text.includes(from), `fixture drift: ${from} not in ${p}`); write(p, text.replace(from, () => to)); },
    json(p, edit) { const value = JSON.parse(read(p)); edit(value); write(p, JSON.stringify(value, null, 2) + '\n'); },
    run(script, ...args) {
      const r = spawnSync(process.execPath, [path(`scripts/${script}`), ...args], { cwd: dir, encoding: 'utf8' });
      return { status: r.status, output: r.stdout + r.stderr };
    },
  };
}

const passes = result => assert.equal(result.status, 0, result.output);
const fails = (result, message) => {
  assert.notEqual(result.status, 0, `expected failure: ${message}`);
  assert.match(result.output, message);
};
const rejects = (name, mutate, message) => test(`gate rejects ${name}`, () => {
  const c = copy();
  mutate(c);
  fails(c.run('check-foundation.mjs'), message);
});

test('gate accepts the unmodified repository', () => {
  passes(copy().run('check-foundation.mjs'));
  passes(copy().run('check-foundation.mjs', '--with-speckit'));
});

// Scope and traceability
const matrix = 'docs/release-matrix.json';
rejects('a missing feature', c => c.json(matrix, m => m.features.pop()), /Feature matrix incomplete/);
rejects('a missing target', c => c.json(matrix, m => m.platforms.pop()), /Target matrix incomplete/);
rejects('a mobile target restored to 1.0.0', c => c.json(matrix, m => m.platforms.push({ ...m.platforms[0], id: 'flutter' })), /Target matrix incomplete/);
rejects('a dropped deferred target', c => c.json(matrix, m => m.deferred_targets.pop()), /Deferred target list changed/);
rejects('a fallback engine', c => c.json(matrix, m => { m.web_backend.fallback = 'ts-subset'; }), /no fallback engine/);
rejects('an old CLI command', c => c.json(matrix, m => { m.deliverables[0].command = 'adaptive'; }), /CLI deliverable incomplete/);
rejects('missing CLI installed-artifact evidence', c => c.json(matrix, m => { m.deliverables[0].evidence = ['command-tests']; }), /CLI distribution evidence incomplete/);
rejects('missing release evidence', c => c.json(matrix, m => m.required_release_evidence.pop()), /Release evidence list differs/);
rejects('a narrower release policy', c => c.replace('docs/release-policy.md', '- `sbom`\n', ''), /Release policy evidence list differs/);
rejects('conformance drift', c => c.json(matrix, m => { m.features[1].checkpoint = 'C4'; }), /Conformance mismatch: F02/);
rejects('a checkpoint the plan does not cover', c => {
  c.json(matrix, m => { m.features[1].checkpoint = 'C4'; });
  c.replace('docs/conformance.md', '| F02 | C2 |', '| F02 | C4 |');
}, /plan C4 does not mention F02/);
rejects('tasks that omit a mapped feature', c => c.replace('specs/001-foundation/tasks.md', 'F13 game-loop', 'game-loop'), /tasks C7 does not mention F13/);
rejects('platform support drift', c => c.replace('docs/platform-support.md', '| Rust native |', '| Rust |'), /Platform support mismatch: rust/);
rejects('host integration drift', c => c.json(matrix, m => { m.platforms[5].host = 'Choose later.'; }), /Platform support mismatch: svelte/);
rejects('an adapter guide that drifts from the matrix', c => c.replace('docs/manual/adapters/angular.md', 'Zoneless first', 'Zone only'), /Adapter guide differs from the matrix: angular/);
rejects('CLI support drift', c => c.replace('docs/platform-support.md', '(`elshyn`)', '(`other`)'), /Platform support mismatch: cli/);
rejects('an old command in the CLI guide', c => c.replace('docs/cli.md', 'elshyn doctor', 'adaptive doctor'), /CLI command name must be elshyn/);
rejects('a republished deferred guide', c => c.write('docs/manual/adapters/swift.md', '# Swift\n'), /Deferred target published/);
rejects('a target dropping a feature', c => c.json(matrix, m => { delete m.platforms[0].feature_mapping.F07; }), /Incomplete feature mapping: rust/);
rejects('an unsupported feature mapping', c => c.json(matrix, m => { m.platforms[0].feature_mapping.F07 = 'deferred'; }), /Incomplete feature mapping: rust/);
rejects('a target dropping evidence', c => c.json(matrix, m => { m.platforms[0].evidence.pop(); }), /Incomplete target evidence: rust/);
rejects('a native mobile support kind', c => c.json(matrix, m => { m.platforms[0].support_kinds.push('native-mobile-sdk'); }), /Invalid support kind: rust/);
rejects('a missing adapter guide', c => rmSync(c.path('docs/manual/adapters/vue.md')), /Missing guide: vue/);
rejects('a missing example scaffold', c => rmSync(c.path('examples/vue/README.md')), /Missing example scaffold: vue/);
rejects('a moved CLI checkpoint', c => c.json(matrix, m => { m.deliverables[0].checkpoint = 'C8'; }), /CLI checkpoint mismatch/);
rejects('a removed acceptance criterion', c => {
  c.json(matrix, m => { for (const f of m.features) f.acceptance_criteria = f.acceptance_criteria.replace('/AC09', ''); });
  c.replace('specs/001-foundation/spec.md', '- AC09:', '- Old:');
}, /must be AC01-AC10/);
rejects('an unmarked deferred skill', c => c.replace('.claude/skills/native-mobile-hosts/SKILL.md', 'DEFERRED ', ''), /Deferred marking wrong: native-mobile-hosts/);
rejects('a command-running setting', c => c.json('.claude/settings.json', s => { s.statusLine = { type: 'command', command: 'x' }; }), /Unexpected settings change/);
rejects('a project command directory', c => c.write('.claude/commands/x.md', 'x\n'), /Unapproved extension surface/);
rejects('a literal npm credential beside a placeholder', c => c.write('.npmrc', ['//a.example/:_au', 'th=abc\n//b.example/:_au', 'thToken=${NPM_TOKEN}\n'].join('')), /Possible key material: \.npmrc/);
rejects('a literal npm credential ended by a carriage return', c => c.write('.npmrc', ['//a.example/:_au', 'th=abc\r'].join('')), /Possible key material: \.npmrc/);
rejects('a literal npm credential with a quoted key', c => c.write('.npmrc', ['"//a.example/:_au', 'thToken"=abc\n'].join('')), /Possible key material: \.npmrc/);
rejects('a literal npm credential for a registry path with a semicolon', c => c.write('.npmrc', ['//r.example/a;b/:_au', 'thToken=abc\n'].join('')), /Possible key material: \.npmrc/);
test('gate accepts a completed CLI task', () => {
  const c = copy();
  c.replace('specs/001-foundation/tasks.md', '- [ ] C7:', '- [x] C7:');
  passes(c.run('check-foundation.mjs'));
});
test('gate accepts an .npmrc placeholder', () => {
  const c = copy();
  c.write('.npmrc', ['//a.example/:_au', 'thToken=${NPM_TOKEN}\n'].join(''));
  passes(c.run('check-foundation.mjs'));
});
test('gate scans the Git file list, including force-added ignored files', () => {
  const c = copy();
  const git = (...args) => assert.equal(spawnSync('git', args, { cwd: c.dir }).status, 0, args.join(' '));
  git('init', '-q');
  git('add', '-A');
  passes(c.run('check-foundation.mjs'));
  c.write('prod.env', 'X=1\n');
  passes(c.run('check-foundation.mjs'));
  git('add', '-f', 'prod.env');
  fails(c.run('check-foundation.mjs'), /Possible key material: prod\.env/);
});
rejects('a reserved checkpoint', c => {
  c.json(matrix, m => { m.features[0].checkpoint = 'C6'; });
  c.replace('docs/conformance.md', '| F01 | C2 |', '| F01 | C6 |');
}, /Invalid checkpoint C6/);
rejects('a plan that omits a mapped feature', c => c.replace('specs/001-foundation/plan.md', 'F13 game-loop', 'game-loop'), /plan C7 does not mention F13/);
rejects('an unknown acceptance criterion', c => {
  c.json(matrix, m => { m.features[1].acceptance_criteria = 'AC99'; });
}, /Unknown acceptance criterion AC99|traced to no feature/);
rejects('an extra acceptance criterion', c => c.replace('specs/001-foundation/spec.md', '\nNon-goals', '- AC11: orphan.\n\nNon-goals'), /must be AC01-AC10/);
rejects('an untraced acceptance criterion', c => {
  c.json(matrix, m => { for (const f of m.features) f.acceptance_criteria = f.acceptance_criteria.split('/').filter(a => a !== 'AC09').join('/'); });
}, /traced to no feature: AC09/);
rejects('product scope drift', c => c.replace('docs/product-scope.md', '| F04 | Virtualization |', '| F04 | Lists |'), /Product scope mismatch: F04/);
rejects('constitution drift', c => appendFileSync(c.path('.specify/memory/constitution.md'), 'x\n'), /Constitution mirror differs/);

// Agents and skills
const agent = name => `.claude/agents/${name}.md`;
rejects('a removed agent', c => rmSync(c.path(agent('tooling-engineer'))), /Unexpected agent inventory/);
rejects('a removed skill', c => rmSync(c.path('.claude/skills/test-first'), { recursive: true }), /Unexpected project skill inventory/);
rejects('a changed model', c => c.replace(agent('architect'), 'model: opus', 'model: sonnet'), /Agent model mismatch: architect/);
rejects('invalid routing agreed by both files', c => {
  c.replace(agent('architect'), 'model: opus', 'model: sonnet');
  c.json('docs/engineering/agent-models.json', m => { m.architect = 'sonnet'; });
}, /Invalid model routing: architect/);
rejects('a reviewer with write tools', c => c.replace(agent('security-reviewer'), 'tools: Read, Grep, Glob', 'tools: Read, Grep, Glob, Write'), /Unexpected tool set: security-reviewer/);
rejects('extra agent frontmatter', c => c.replace(agent('repo-scout'), 'model: haiku', 'model: haiku\npermissionMode: bypassPermissions'), /Unexpected or duplicate frontmatter/);
rejects('a duplicate model key', c => c.replace(agent('repo-scout'), 'model: haiku', 'model: haiku\nmodel: opus'), /Unexpected or duplicate frontmatter/);
rejects('an unknown preloaded skill', c => c.replace(agent('architect'), '  - abi-interop', '  - no-such-skill'), /Unknown skill no-such-skill/);
rejects('an unmarked deferred agent', c => c.replace(agent('ios-engineer'), 'DEFERRED ', ''), /Deferred marking wrong: ios-engineer/);
rejects('a stale agent catalog', c => appendFileSync(c.path('docs/engineering/agent-catalog.md'), 'x\n'), /Agent catalog parity failed/);

// Spec Kit integrity and attribution
rejects('a changed Spec Kit file', c => appendFileSync(c.path('.specify/workflows/speckit/workflow.yml'), '# x\n'), /Spec Kit file changed: \.specify\/workflows/);
rejects('a changed Spec Kit skill', c => appendFileSync(c.path('.claude/skills/speckit-implement/SKILL.md'), 'x\n'), /Spec Kit file changed/);
rejects('an unlisted Spec Kit file', c => c.write('.specify/scripts/extra.ps1', 'x\n'), /Unlisted Spec Kit file/);
rejects('an extension manifest', c => c.write('.specify/extensions.yml', 'x\n'), /Unlisted Spec Kit file|Unapproved extension surface/);
rejects('an MCP configuration', c => c.write('.mcp.json', '{}\n'), /Unapproved extension surface/);
rejects('an altered license notice', c => c.replace('THIRD_PARTY_NOTICES.md', 'Copyright GitHub, Inc.', 'Copyright someone'), /license notice changed/);
test('gate ignores Spec Kit install timestamps only', () => {
  const c = copy();
  c.write('.specify/integrations/claude.manifest.json', c.read('.specify/integrations/claude.manifest.json').replace(/"installed_at": "[^"]*"/, '"installed_at": "2030-01-01T00:00:00+00:00"'));
  passes(c.run('check-foundation.mjs'));
});

// Settings
const settings = '.claude/settings.json';
rejects('a removed deny rule', c => c.json(settings, s => s.permissions.deny.shift()), /Missing deny rule/);
rejects('a pre-approved permission', c => c.json(settings, s => { s.permissions.allow = ['Bash(*)']; }), /pre-approved/);
rejects('broad auto-approval', c => c.json(settings, s => { s.permissions.defaultMode = 'bypassPermissions'; }), /Unexpected settings change/);

// Key material. Values are assembled at run time so this file stays clean.
const fakeKey = ['-----BEGIN ', 'PRIVATE KEY-----\nnot-a-real-key\n'].join('');
rejects('a private key header', c => c.write('tests/fixtures/sample.txt', fakeKey), /Possible key material: tests\/fixtures\/sample\.txt/);
rejects('a key-named file called synthetic', c => c.write('tests/fixtures/a.synthetic.pem', 'x\n'), /Possible key material/);
rejects('an npm token in the root .npmrc', c => c.write('.npmrc', ['//registry.npmjs.org/:_auth', 'Token=abc\n'].join('')), /Possible key material: \.npmrc/);
rejects('an environment file', c => c.write('.env', 'X=1\n'), /Possible key material: \.env/);
test('gate accepts a non-secret .npmrc and never prints matched values', () => {
  const c = copy();
  c.write('.npmrc', 'engine-strict=true\n');
  passes(c.run('check-foundation.mjs'));
  c.write('leak.txt', fakeKey);
  assert.doesNotMatch(c.run('check-foundation.mjs').output, /not-a-real-key/);
});
const fixture = (c, extra) => {
  c.write('tests/fixtures/sample.txt', fakeKey);
  const sha256 = createHash('sha256').update(fakeKey).digest('hex');
  c.json('docs/engineering/reviewed-fixtures.json', f => f.files.push({ path: 'tests/fixtures/sample.txt', sha256, reason: 'test', ...extra }));
};
rejects('an unapproved fixture entry', c => fixture(c, {}), /needs path, sha256, reason and approvedBy/);
test('gate accepts a reviewed fixture until its bytes change', () => {
  const c = copy();
  fixture(c, { approvedBy: 'maintainer' });
  passes(c.run('check-foundation.mjs'));
  appendFileSync(c.path('tests/fixtures/sample.txt'), 'x');
  fails(c.run('check-foundation.mjs'), /Possible key material/);
});

// Documentation synchronization
const page = 'docs/manual/help.md';
const snapshot = c => ['wiki', 'site/src/content/docs'].map(d => readdirSync(c.path(d), { recursive: true }).sort().join()).join() + c.read('wiki/help.md');
const docsRejects = (name, mutate, message) => test(`docs sync rejects ${name} and writes nothing`, () => {
  const c = copy();
  appendFileSync(c.path('docs/manual/api.md'), '\nA valid change.\n');
  mutate(c);
  const beforeRun = snapshot(c), api = c.read('wiki/api.md');
  fails(c.run('sync-docs.mjs'), message);
  assert.equal(snapshot(c), beforeRun);
  assert.equal(c.read('wiki/api.md'), api);
});
docsRejects('raw HTML', c => appendFileSync(c.path(page), '\n<script>alert(1)</script>\n'), /Raw HTML/);
docsRejects('HTML behind escaped backticks', c => appendFileSync(c.path(page), '\n\\`<img src=x onerror=a>\\`\n'), /Escaped backtick/);
docsRejects('a script link', c => appendFileSync(c.path(page), '\n[x](javascript:alert)\n'), /Unsafe link/);
docsRejects('an entity-encoded link', c => appendFileSync(c.path(page), '\n[x](&#106;avascript:alert)\n'), /Unsafe link/);
docsRejects('a data reference link', c => appendFileSync(c.path(page), '\n[x]: data:text/html,hi\n'), /Reference link/);
docsRejects('a quoted reference link', c => appendFileSync(c.path(page), '\n> [a\\]b]: javascript:alert\n'), /Reference link/);
docsRejects('a destination on the next quoted line', c => appendFileSync(c.path(page), '\n> [x](\n> javascript:alert)\n'), /same line|Unsafe link/);
docsRejects('HTML after a backslash inside code', c => appendFileSync(c.path(page), '\n`x\\`<img src=x onerror=a>`\n'), /Escaped backtick/);
docsRejects('HTML hidden by a list fence', c => appendFileSync(c.path(page), '\n- item\n\n  ```\n  code\n<img src=x onerror=a>\n  ```\n'), /Indented or nested code fence/);
docsRejects('HTML behind a carriage return inside a fence', c => appendFileSync(c.path(page), '\n```\nx\r```\n<img src=x onerror=a>\n```\n'), /Lone carriage return/);
docsRejects('HTML in a code span split by carriage returns', c => appendFileSync(c.path(page), '\n`a\r\r<img src=x onerror=a>`\n'), /Lone carriage return/);
docsRejects('HTML between code spans across lines', c => appendFileSync(c.path(page), '\na `\n# h <img src=x>\n` b\n'), /Raw HTML/);
docsRejects('HTML between code spans in a table', c => appendFileSync(c.path(page), '\n| a ` | <img src=x> ` |\n'), /Raw HTML/);
docsRejects('an unclosed fence', c => appendFileSync(c.path(page), '\n```\nrest\n'), /Unclosed code fence/);
docsRejects('an unexpected source file', c => c.write('docs/manual/x.mdx', '# X\n'), /Unsupported file/);
docsRejects('an unsafe title', c => c.write('docs/manual/x.md', '# A|B\n'), /Unsafe title/);
docsRejects('an unexpected generated file', c => c.write('site/src/content/docs/evil.mdx', 'x\n'), /Unexpected file in generated output/);
docsRejects('a directory where a page belongs', c => { rmSync(c.path('wiki/quickstart.md')); mkdirSync(c.path('wiki/quickstart.md')); }, /not a regular file/);

test('docs sync accepts code samples and ordinary links', () => {
  const c = copy();
  appendFileSync(c.path(page), '\n```html\n<script>ok()</script>\n```\n\nUse `<canvas>` and [site](https://example.com) or [page](cli.md#top).\n');
  passes(c.run('sync-docs.mjs'));
  passes(c.run('sync-docs.mjs', '--check'));
  assert.match(c.read('site/src/content/docs/help.md'), /<canvas>/);
});

const linkRejects = (name, linkPath, message) => test(`docs sync rejects ${name}`, () => {
  const c = copy();
  const outside = mkdtempSync(join(workspace, 'outside-'));
  writeFileSync(join(outside, 'secret.md'), '# Outside\n');
  const link = c.path(linkPath);
  if (existsSync(link)) cpSync(link, outside, { recursive: true }), rmSync(link, { recursive: true });
  symlinkSync(outside, link, 'junction');
  const beforeRun = readdirSync(outside, { recursive: true }).sort().join();
  fails(c.run('sync-docs.mjs'), message);
  fails(c.run('sync-docs.mjs', '--check'), message);
  assert.equal(readdirSync(outside, { recursive: true }).sort().join(), beforeRun);
});
linkRejects('a linked source directory', 'docs/manual/extra', /Symlink/);
linkRejects('a linked output directory', 'wiki', /Symlink or junction/);
linkRejects('a linked output parent', 'site/src', /Symlink or junction/);

test('docs sync rejects a symlinked page', t => {
  const c = copy();
  const outside = join(workspace, `outside-${count}.md`);
  writeFileSync(outside, '# Outside\n');
  try { symlinkSync(outside, c.path('docs/manual/linked.md'), 'file'); }
  catch (e) { if (e.code === 'EPERM') return t.skip('creating file symlinks needs privileges on this host'); throw e; }
  fails(c.run('sync-docs.mjs'), /Symlink or special file/);
});

test('docs sync rejects a hard-linked page', () => {
  const c = copy();
  const outside = join(workspace, `hard-${count}.md`);
  writeFileSync(outside, '# Outside\n');
  linkSync(outside, c.path('docs/manual/linked.md'));
  fails(c.run('sync-docs.mjs'), /Hard link/);
});

test('agent sync does not write a missing output through a junctioned directory', () => {
  const c = copy();
  const outside = join(workspace, `agents-${count}`);
  renameSync(c.path('docs/engineering'), outside);
  rmSync(join(outside, 'agent-catalog.md'));
  symlinkSync(outside, c.path('docs/engineering'), 'junction');
  fails(c.run('sync-agents.mjs'), /Linked output not allowed/);
  assert.equal(existsSync(join(outside, 'agent-catalog.md')), false);
});

const workflow = '.github/workflows/ci.yml';
rejects('an action pinned to a tag', c => c.write(workflow, c.read(workflow).replace(/actions\/checkout@[0-9a-f]{40}/, 'actions/checkout@v7')), /Action not pinned to a commit/);
rejects('a workflow with write permission', c => c.replace(workflow, 'contents: read', 'contents: write'), /permissions must be read-only/);
rejects('a job that widens permissions', c => c.replace(workflow, '    timeout-minutes: 30\n    steps:', '    timeout-minutes: 30\n    permissions:\n      contents: read\n    steps:'), /permissions must be read-only/);
rejects('a privileged trigger', c => c.replace(workflow, '  workflow_dispatch:', '  pull_request_target:'), /Forbidden workflow feature/);
rejects('event data in a command', c => c.replace(workflow, 'run: node scripts/check-all.mjs', 'run: echo ${{ github.event.pull_request.title }}'), /Forbidden workflow feature/);
rejects('a publishing step', c => c.replace(workflow, 'run: node scripts/check-all.mjs', 'run: npm publish'), /must not publish/);
rejects('persisted checkout credentials', c => c.write(workflow, c.read(workflow).replace('persist-credentials: false', 'persist-credentials: true')), /must not persist credentials/);
rejects('a floating Rust channel', c => c.replace('rust-toolchain.toml', 'channel = "1.100.1"', 'channel = "stable"'), /exact version/);
rejects('a ranged development dependency', c => c.json('package.json', p => { p.devDependencies.typescript = '^6.0.3'; }), /must be exact: typescript/);
rejects('an unpinned tool', c => c.json('docs/engineering/tools.json', x => { x.gitleaks['linux-x64'].sha256 = ''; }), /Unpinned tool: gitleaks/);
rejects('a weakened release-age policy', c => c.replace('pnpm-workspace.yaml', 'minimumReleaseAge: 20160', 'minimumReleaseAge: 0'), /Missing pnpm policy/);

rejects('a scanner allowlist', c => appendFileSync(c.path('.gitleaks.toml'), "\n[allowlist]\npaths = ['.*']\n"), /Scanner configuration changed/);
rejects('an extra allowed license', c => c.replace('deny.toml', '"Zlib",', '"Zlib",\n  "GPL-3.0",'), /Dependency policy changed/);
rejects('an ignored advisory', c => c.replace('deny.toml', 'yanked = "deny"', 'yanked = "deny"\nignore = ["RUSTSEC-0000-0000"]'), /Dependency policy changed/);
rejects('two pnpm versions', c => c.json('docs/engineering/tools.json', x => { x.pnpm.version = '1.0.0'; }), /pnpm versions differ/);

const settingsFile = '.claude/settings.json';
const withoutRule = test => c => c.json(settingsFile, s => { s.permissions.deny = s.permissions.deny.filter(rule => !test(rule)); });
rejects('a missing PowerShell deny rule', withoutRule(r => r === 'PowerShell(git push *)'), /Missing deny rule: PowerShell\(git push \*\)/);
rejects('an unprotected approvals folder', withoutRule(r => r.includes('approvals')), /Missing deny rule: Edit/);
rejects('Spec Kit implementation allowed', withoutRule(r => r === 'Skill(speckit-implement)'), /Missing deny rule: Skill/);
rejects('auto mode allowed', c => c.json(settingsFile, s => { delete s.permissions.disableAutoMode; }), /Auto and bypass modes/);

const approval = 'specs/001-foundation/approvals/C0.json';
const record = commit => JSON.stringify({ checkpoint: 'C0', commit, scope: ['F01'], paths: ['crates/core/'], reviews: ['docs/constitution.md'], decision: 'approved', approvedBy: 'test', date: '2026-01-01' });
rejects('an incomplete approval record', c => c.write(approval, '{"checkpoint":"C0"}\n'), /Incomplete approval record/);
rejects('an approval of an unknown commit', c => c.write(approval, record('a'.repeat(40))), /commit outside this branch/);
test('gate accepts a complete approval record for a commit in the branch', () => {
  const c = copy();
  const git = (...args) => {
    const r = spawnSync('git', ['-c', 'user.name=test', '-c', 'user.email=test@example.invalid', '-c', 'commit.gpgsign=false', ...args], { cwd: c.dir, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    return r.stdout.trim();
  };
  git('init', '-q');
  git('add', '-A');
  git('commit', '-qm', 'fixture');
  c.write(approval, record(git('rev-parse', 'HEAD')));
  passes(c.run('check-foundation.mjs'));
});

test('agent sync regenerates a stale catalog', () => {
  const c = copy();
  appendFileSync(c.path('docs/engineering/agent-catalog.md'), 'x\n');
  fails(c.run('sync-agents.mjs', '--check'), /Stale docs\/engineering\/agent-catalog/);
  passes(c.run('sync-agents.mjs'));
  passes(c.run('sync-agents.mjs', '--check'));
});
