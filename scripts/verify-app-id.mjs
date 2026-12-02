import fs from 'node:fs';
import path from 'node:path';

const gradlePath = path.resolve(process.cwd(), 'app/build.gradle.kts');
const manifestPath = path.resolve(process.cwd(), 'public/manifest.json');
const legalPath = path.resolve(process.cwd(), 'src/config/legal.ts');

if (!fs.existsSync(gradlePath)) {
  console.error('[verify-app-id] Missing app/build.gradle.kts');
  process.exit(1);
}

const gradleContent = fs.readFileSync(gradlePath, 'utf8');
const match = gradleContent.match(/applicationId\s*=\s*"([^"]+)"/);

if (!match) {
  console.error('[verify-app-id] Could not locate applicationId in app/build.gradle.kts');
  process.exit(1);
}

const appId = match[1];
if (appId !== 'com.kurotube.app' && !appId.startsWith('com.kurotube.app.')) {
  console.error(`[verify-app-id] Expected applicationId "com.kurotube.app" (or remixed suffix), got "${appId}"`);
  process.exit(1);
}

if (fs.existsSync(manifestPath)) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.id !== 'com.kurotube.app') {
    console.error(`[verify-app-id] Expected manifest.json id "com.kurotube.app", got "${manifest.id}"`);
    process.exit(1);
  }
}

if (fs.existsSync(legalPath)) {
  const legal = fs.readFileSync(legalPath, 'utf8');
  if (!legal.includes('com.kurotube.app')) {
    console.error('[verify-app-id] Expected com.kurotube.app reference in src/config/legal.ts');
    process.exit(1);
  }
}

console.log('[verify-app-id] PASS: applicationId is locked to "com.kurotube.app"');
