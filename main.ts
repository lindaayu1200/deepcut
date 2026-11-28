// DEEPCUT's hand-in program packages the static deal index and any captured views.
// It copies the app and screenshots into the requested output directory without a build step.
// It then writes the judge-readable dossier using the vendored make.fun frontend helper.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function packageSubmission() {
  mkdirSync(OUTPUT, { recursive: true });
  cpSync(join(ROOT, 'app'), join(OUTPUT, 'app'), { recursive: true });

  const screenshots = join(ROOT, 'screenshots');
  const outputScreenshots = join(OUTPUT, 'screenshots');
  mkdirSync(outputScreenshots, { recursive: true });
  if (existsSync(screenshots)) cpSync(screenshots, outputScreenshots, { recursive: true });

  writeFileSync(join(OUTPUT, 'dossier.json'), buildDossier(OUTPUT, DOSSIER_OPTIONS));
}

packageSubmission();
