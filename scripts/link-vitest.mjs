import { existsSync, mkdirSync, readdirSync, symlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';

const packageJson = join('node_modules', 'vitest', 'package.json');
if (existsSync(packageJson)) {
  process.exit(0);
}

const store = join('node_modules', '.pnpm');
if (!existsSync(store)) {
  process.exit(0);
}

const hashed = readdirSync(store).find((name) => name.startsWith('vitest@'));
if (!hashed) {
  process.exit(0);
}

const realPackage = join(store, hashed, 'node_modules', 'vitest');
const expectedPackage = join(store, 'vitest@5.1.1', 'node_modules', 'vitest');
mkdirSync(join(store, 'vitest@5.1.1', 'node_modules'), { recursive: true });

if (!existsSync(expectedPackage)) {
  symlinkSync(resolve(realPackage), expectedPackage, 'junction');
}

if (!existsSync(packageJson)) {
  mkdirSync('node_modules', { recursive: true });
  try {
    symlinkSync(expectedPackage, join('node_modules', 'vitest'), 'junction');
  } catch {
    // The root junction can already exist and still point at the path we just created.
  }
}
