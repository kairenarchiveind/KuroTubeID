import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ZONES, getZoneById } from '../../data/zones.ts';

describe('Zone and Ranking Category Data & Rendering Safeguards', () => {
  it('defines exactly 12 unique category zones matching a 2x6 grid', () => {
    assert.equal(ZONES.length, 12);
    const ids = new Set(ZONES.map((z) => z.id));
    assert.equal(ids.size, 12);
    for (const zone of ZONES) {
      assert.equal(getZoneById(zone.id)?.id, zone.id);
      assert.ok(zone.coverImage, `Missing coverImage for zone ${zone.id}`);
      assert.ok(zone.subCategories.length >= 2, `Missing subCategories for zone ${zone.id}`);
    }
  });

  it('backs all 12 zone cover images with original public PNGs and offline Android WebPs', () => {
    const coverImages = new Set<string>();
    for (const zone of ZONES) {
      const rel = zone.coverImage!.replace(/^\.\//, '');
      assert.ok(!coverImages.has(rel), `Duplicate coverImage ${rel}`);
      coverImages.add(rel);

      const publicPath = path.resolve(process.cwd(), 'public', rel);
      assert.ok(fs.existsSync(publicPath), `Missing public cover asset: ${publicPath}`);

      const webpRel = rel.replace(/\.png$/i, '.webp');
      const androidAssetPath = path.resolve(process.cwd(), 'app/src/main/assets', webpRel);
      assert.ok(fs.existsSync(androidAssetPath), `Missing Android WebP cover asset: ${androidAssetPath}`);
    }
  });

  it('keeps ZonesPage and ZoneOverviewCards free of Android WebView GPU tile corruption triggers', () => {
    const zonesPage = fs.readFileSync(path.resolve(process.cwd(), 'src/pages/ZonesPage.tsx'), 'utf8');
    const overviewCards = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/zones/ZoneOverviewCards.tsx'),
      'utf8'
    );
    const vectorCover = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/zones/ZoneVectorCover.tsx'),
      'utf8'
    );

    assert.equal(zonesPage.includes('overflow-x-clip'), false);
    assert.equal(zonesPage.includes('active:opacity-'), false);
    assert.equal(overviewCards.includes('active:opacity-'), false);
    assert.equal(overviewCards.includes('w-full h-full'), false);
    assert.equal(overviewCards.includes('aspect-[4/3]'), true);
    assert.equal(vectorCover.includes('decoding="sync"'), true);
  });
});
