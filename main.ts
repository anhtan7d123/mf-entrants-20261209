import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDirectory = process.env.MAKEFUN_BOT_DIR ?? '.';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(join(botDirectory, 'BOUNTY.json'), join(outputDirectory, 'BOUNTY.json'));
