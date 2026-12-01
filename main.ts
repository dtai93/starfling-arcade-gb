// Copy the static game and screenshots, then write the gate's byte-exact dossier.
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameSource = join(here, 'game');
const screenshotSource = join(here, 'screenshots');
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

if (!existsSync(gameSource) || !existsSync(screenshotSource)) {
  throw new Error('main.ts requires both game/ and screenshots/ beside it');
}
mkdirSync(out, { recursive: true });
for (const [source, name] of [[gameSource, 'game'], [screenshotSource, 'screenshots']]) {
  const destination = join(out, name);
  rmSync(destination, { recursive: true, force: true });
  cpSync(source, destination, { recursive: true });
}
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
