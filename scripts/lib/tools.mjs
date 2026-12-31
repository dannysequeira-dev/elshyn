// Downloads pinned tools into .artifacts/, verifying SHA-256 on every use. Nothing is installed globally.
import { createHash } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const manifest = JSON.parse(readFileSync(join(root, 'docs/engineering/tools.json'), 'utf8'));
const digest = data => createHash('sha256').update(data).digest('hex');

export async function tool(name) {
  const spec = manifest[name];
  const platform = `${process.platform}-${process.arch}`;
  const asset = spec?.[platform];
  if (!asset) throw new Error(`No pinned ${name} for ${platform}`);
  const archive = join(root, '.artifacts/tool-archives', basename(asset.url));
  // A cached archive is as untrusted as a download: both must match the pin.
  if (!existsSync(archive) || digest(readFileSync(archive)) !== asset.sha256) {
    const response = await fetch(asset.url);
    if (!response.ok) throw new Error(`Download failed (${response.status}): ${asset.url}`);
    const data = Buffer.from(await response.arrayBuffer());
    if (digest(data) !== asset.sha256) throw new Error(`Checksum mismatch: ${asset.url}`);
    mkdirSync(join(root, '.artifacts/tool-archives'), { recursive: true });
    writeFileSync(archive, data);
  }
  const directory = join(root, '.artifacts/tools', `${name}-${spec.version}`);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  // Windows ships bsdtar, which also reads zip; the tar found on PATH may not.
  const tar = process.platform === 'win32' ? join(process.env.SystemRoot, 'System32', 'tar.exe') : 'tar';
  const extracted = spawnSync(tar, ['-xf', archive, '-C', directory], { stdio: 'inherit' });
  if (extracted.status !== 0) throw new Error(`Extraction failed: ${archive}`);
  const file = process.platform === 'win32' ? `${spec.binary}.exe` : spec.binary;
  const found = readdirSync(directory, { recursive: true }).map(String).find(p => basename(p) === file);
  if (!found) throw new Error(`${file} not found in ${archive}`);
  if (process.platform !== 'win32') chmodSync(join(directory, found), 0o755);
  return join(directory, found);
}
