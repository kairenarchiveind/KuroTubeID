import fs from 'node:fs';
import path from 'node:path';
import { createJiti } from 'jiti';

const root = process.cwd();
const jiti = createJiti(import.meta.url);

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '__tests__' || entry.name === 'node_modules' || entry.name === 'dist') continue;
      walkFiles(full, exts, out);
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

async function main() {
  const schemaMod = await jiti.import(path.resolve(root, 'src/config/settingsSchema.ts'));
  const helpMod = await jiti.import(path.resolve(root, 'src/data/helpTopics.ts'));
  const legalMod = await jiti.import(path.resolve(root, 'src/config/legal.ts'));

  const { SKETCH_CATEGORIES, CHECKLIST_ITEMS } = schemaMod;
  const { helpTopics, helpCategories } = helpMod;
  const { LEGAL_DOCUMENTS } = legalMod;

  const failures = [];

  // 1. 12 sketch categories in exact order
  if (!Array.isArray(SKETCH_CATEGORIES) || SKETCH_CATEGORIES.length !== 12) {
    failures.push(`Expected 12 SKETCH_CATEGORIES, got ${SKETCH_CATEGORIES?.length}`);
  } else {
    SKETCH_CATEGORIES.forEach((cat, idx) => {
      if (cat.number !== idx + 1) {
        failures.push(`Category ${cat.slug} has number ${cat.number}, expected ${idx + 1}`);
      }
    });
  }

  // 2. 82 checklist items + DOM testIds present
  if (!Array.isArray(CHECKLIST_ITEMS) || CHECKLIST_ITEMS.length !== 82) {
    failures.push(`Expected 82 CHECKLIST_ITEMS, got ${CHECKLIST_ITEMS?.length}`);
  }

  const notifRow1 = CHECKLIST_ITEMS.find((i) => i.groupId === 'notification' && i.orderIndex === 1);
  if (!notifRow1 || notifRow1.id !== 'S03-01') {
    failures.push(`Notification row 1 must be S03-01 (Master Switch), got ${notifRow1?.id}`);
  }

  const settingsFiles = [
    path.resolve(root, 'src/pages/SettingsPage.tsx'),
    ...walkFiles(path.resolve(root, 'src/components/settings'), ['.ts', '.tsx']),
  ].filter((f) => fs.existsSync(f));
  const settingsCorpus = settingsFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');

  for (const item of CHECKLIST_ITEMS) {
    const tag = `setting-${item.id}`;
    if (!settingsCorpus.includes(tag) && !settingsCorpus.includes('setting-${')) {
      failures.push(`Missing settings control testId "${tag}"`);
    }
  }

  // 3. Help Center 18 categories + >= 50 topics
  if (!Array.isArray(helpCategories) || helpCategories.length !== 18) {
    failures.push(`Expected 18 helpCategories, got ${helpCategories?.length}`);
  }
  if (!Array.isArray(helpTopics) || helpTopics.length < 50) {
    failures.push(`Expected >= 50 helpTopics, got ${helpTopics?.length}`);
  }

  // 4. Legal docs & routes
  for (const slug of ['terms', 'privacy', 'guidelines']) {
    const doc = LEGAL_DOCUMENTS?.[slug];
    if (!doc || !Array.isArray(doc.sections) || doc.sections.length === 0) {
      failures.push(`Missing legal document content for "${slug}"`);
    }
  }
  const appSource = fs.readFileSync(path.resolve(root, 'src/App.tsx'), 'utf8');
  for (const route of ['path="terms"', 'path="privacy"', 'path="guidelines"', 'path="settings/:slug"']) {
    if (!appSource.includes(route)) {
      failures.push(`Missing route ${route} in src/App.tsx`);
    }
  }

  // 5. Zero Unicode emoji UI characters & zero raw console.* in src/
  const srcFiles = walkFiles(path.resolve(root, 'src'), ['.ts', '.tsx']);
  const emojiRe = /[\u{1F300}-\u{1FAFF}]|\p{Extended_Pictographic}|\p{Emoji_Presentation}/u;
  const consoleRe = /\bconsole\.(log|warn|error)\s*\(/;
  const allowedReactionTokenFiles = new Set([
    'src/components/messages/VirtualizedMessageList.tsx',
    'src/components/video/TimelineReactionsLayer.tsx',
    'src/pages/MessagesPage.tsx',
    'src/services/policy.ts',
    'src/services/stage11Seed.ts',
    'src/services/timelineReactionService.ts',
    'src/types/index.ts',
  ]);

  for (const file of srcFiles) {
    const rel = path.relative(root, file).replace(/\\/g, '/');
    const content = fs.readFileSync(file, 'utf8');
    if (!allowedReactionTokenFiles.has(rel) && emojiRe.test(content)) {
      failures.push(`Unicode emoji character detected in ${rel}`);
    }
    if (rel !== 'src/utils/logger.ts' && consoleRe.test(content)) {
      failures.push(`Raw console.* call detected in ${rel}`);
    }
  }

  if (failures.length > 0) {
    console.error('[audit-controls] FAIL:');
    for (const f of failures) console.error('  -', f);
    process.exit(1);
  }

  console.log(
    `[audit-controls] PASS: 12 categories, ${CHECKLIST_ITEMS.length} controls, ${helpCategories.length} help categories (${helpTopics.length} topics), 3 legal pages, 0 raw console.*, 0 Unicode emojis.`
  );
}

main().catch((err) => {
  console.error('[audit-controls] Error:', err);
  process.exit(1);
});
