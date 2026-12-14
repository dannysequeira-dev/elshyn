import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const run = (cmd, args) => {
  console.log(`\n> ${cmd} ${args.join(' ')}`);
  const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};
run(process.execPath, ['scripts/check-foundation.mjs']);
run('cargo', ['fmt', '--all', '--', '--check']);
run('cargo', ['clippy', '--workspace', '--all-targets', '--', '-D', 'warnings']);
run('cargo', ['test', '--workspace']);
run('cargo', ['check', '--target', 'wasm32-unknown-unknown', '-p', 'elshyn-wasm']);
const pnpm = process.env.npm_execpath;
if (!pnpm || !pnpm.toLowerCase().includes('pnpm')) {
  throw new Error('Run this gate via pnpm run check:scaffold.');
}
run(process.execPath, [pnpm, '--filter', '@elshyn/web', 'typecheck']);
console.log('Scaffold quality checks passed. No engine features exist yet.');
