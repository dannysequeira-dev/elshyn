// The one validation entry point, used both locally and by CI. Output is also written to .artifacts/logs.
import { spawn } from 'node:child_process';
import { createWriteStream, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tool } from './lib/tools.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
mkdirSync(join(root, '.artifacts/logs'), { recursive: true });
const log = createWriteStream(join(root, `.artifacts/logs/check-all-${process.platform}-${process.arch}.log`));
const say = text => { process.stdout.write(text); log.write(text); };
const run = (cmd, args) => new Promise((done, failed) => {
  say(`\n$ ${cmd} ${args.join(' ')}\n`);
  const child = spawn(cmd, args, { cwd: root });
  child.stdout.on('data', say);
  child.stderr.on('data', say);
  child.on('error', failed);
  child.on('close', code => { say(`# exit ${code}\n`); if (code === 0) done(); else failed(new Error(`Failed: ${args[0]}`)); });
});

try {
  say(`node ${process.version} ${process.platform}-${process.arch}\n`);
  await run('git', ['rev-parse', 'HEAD']);
  await run('git', ['status', '--porcelain']);
  await run(await tool('pnpm'), ['install', '--frozen-lockfile']);
  await run(process.execPath, ['scripts/check-quality.mjs']);
  await run(process.execPath, ['scripts/check-supply-chain.mjs']);
  say('\nAll checks passed. No engine behavior exists or was tested.\n');
} catch (error) {
  say(`\n${error.message}\n`);
  process.exitCode = 1;
} finally {
  log.end();
}
