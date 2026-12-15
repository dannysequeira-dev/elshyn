// Scaffold quality gate. It builds and lints placeholders; it tests no engine behavior.
// --rust-only is for compatibility platforms without pinned JavaScript tools.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const run = (cmd, args) => {
  console.log(`\n> ${cmd} ${args.join(' ')}`);
  const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};
const rustOnly = process.argv.includes('--rust-only');

run(process.execPath, ['scripts/check-foundation.mjs', '--with-speckit']);
run(process.execPath, ['--test', 'scripts/tests/*.test.mjs']);
run('rustc', ['-Vv']);
run('cargo', ['fmt', '--all', '--', '--check']);
run('cargo', ['clippy', '--locked', '--workspace', '--all-targets', '--', '-D', 'warnings']);
run('cargo', ['test', '--locked', '--workspace']);
run('cargo', ['build', '--locked', '--workspace']);
run('cargo', ['build', '--locked', '--target', 'wasm32-unknown-unknown', '-p', 'elshyn-wasm']);
if (!rustOnly) run(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit', '-p', 'packages/web/tsconfig.json']);
console.log('\nScaffold quality checks passed. No engine features exist yet.');
