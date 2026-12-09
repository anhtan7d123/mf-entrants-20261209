import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDirectory = process.env.MAKEFUN_BOT_DIR ?? '.';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDirectory, 'BOUNTY.json');
const destination = join(outputDirectory, 'BOUNTY.json');

try {
  mkdirSync(outputDirectory, { recursive: true });
  copyFileSync(source, destination);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy BOUNTY.json from ${source} to ${destination}: ${reason}`);
  process.exitCode = 1;
}
