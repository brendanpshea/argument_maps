import { readdirSync } from 'node:fs';
import { join } from 'node:path';

/** The picture files in lessons/images/ (node only: for tests, so every picture a lesson names is checked against a real file). */
export const lessonImageFiles: string[] = readdirSync(join(__dirname, '../../lessons/images'));
