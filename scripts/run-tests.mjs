import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const defaultTestFiles = [
  'tests/settings.checklist.spec.ts',
  'src/services/__tests__/stage16.test.ts',
  'tests/stage17.gates.spec.ts',
].filter((rel) => fs.existsSync(path.join(rootDir, rel)));

const args = process.argv.slice(2);
const testFiles = args.length > 0 ? args : defaultTestFiles;

if (testFiles.length === 0) {
  console.error('No test files found.');
  process.exit(1);
}

const jitiEntry = path.join(rootDir, 'node_modules', 'jiti', 'bin', 'jiti.js');
const useJitiBin = fs.existsSync(jitiEntry);

let hasFailure = false;
for (const file of testFiles) {
  console.log(`\n[test] Running ${file} ...`);
  const cmdArgs = useJitiBin
    ? [jitiEntry, file]
    : [
        '--input-type=module',
        '-e',
        `import { createJiti } from 'jiti'; const jiti = createJiti(import.meta.url); await jiti.import(${JSON.stringify(path.resolve(rootDir, file))});`,
      ];
  const res = spawnSync(process.execPath, cmdArgs, {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'test' },
  });
  if (res.status !== 0) {
    hasFailure = true;
  }
}

process.exit(hasFailure ? 1 : 0);
