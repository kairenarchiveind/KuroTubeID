import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = process.cwd();
const distHtml = path.resolve(root, 'dist/index.html');
const androidHtml = path.resolve(root, 'app/src/main/assets/index.html');
const swDist = path.resolve(root, 'dist/sw.js');
const offlineDist = path.resolve(root, 'dist/offline.html');
const manifestDist = path.resolve(root, 'dist/manifest.json');

const failures = [];

for (const reqFile of [distHtml, androidHtml, swDist, offlineDist, manifestDist]) {
  if (!fs.existsSync(reqFile)) {
    failures.push(`Missing build artifact: ${path.relative(root, reqFile)}`);
  }
}

if (fs.existsSync(distHtml)) {
  const html = fs.readFileSync(distHtml, 'utf8');
  if (html.includes('import.meta')) {
    failures.push('dist/index.html must not contain import.meta');
  }
  if (html.includes('__kuroPerf') || html.includes('Ctrl+Shift+P')) {
    failures.push('DevPerfMonitor code leaked into production dist/index.html');
  }

  const rawKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(2);
  const gzKb = (zlib.gzipSync(html).length / 1024).toFixed(2);

  if (failures.length > 0) {
    console.error('[perf-audit] FAIL:');
    for (const f of failures) console.error('  -', f);
    process.exit(1);
  }

  console.log(
    `[perf-audit] PASS: dist/index.html = ${rawKb} kB raw / ${gzKb} kB gzip; zero devPerfMonitor leakage; PWA assets present.`
  );
} else {
  console.error('[perf-audit] FAIL:');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}
