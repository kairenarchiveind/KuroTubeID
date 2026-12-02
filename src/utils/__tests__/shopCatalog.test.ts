import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SHOP_ITEMS } from '../../services/gamificationCatalog.ts';
import { getMascotCostumeDef } from '../../components/mascot/costumeCatalog.ts';
import {
  getAvatarFrameVisual,
  getConsumableVisual,
  getDanmakuVisualStyle,
  getProfileThemeVisual,
  getStickerPackVisual,
} from '../../services/shopCosmeticStyles.ts';
import { diversifyShopItems, getShopItemFamilyKey } from '../../services/shopOrdering.ts';
import {
  SHOP_CAROUSEL_INTERVAL_MS,
  SHOP_CAROUSEL_SLIDES,
  getNextLeftwardTrackSlot,
  getSlideIndexFromTrackSlot,
  getTrackSlotFromSlideIndex,
} from '../../services/shopCarouselConfig.ts';

describe('KuroShop Expanded Catalog Counts & Uniqueness', () => {
  it('matches exact requested category counts', () => {
    const counts = new Map<string, number>();
    for (const item of DEFAULT_SHOP_ITEMS) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }

    assert.equal(counts.get('sticker_pack'), 110);
    assert.equal(counts.get('danmaku_style'), 105);
    assert.equal(counts.get('profile_theme'), 120);
    assert.equal(counts.get('avatar_frame'), 105);
    assert.equal(counts.get('mascot_outfit'), 115);
    assert.equal(counts.get('consumable'), 125);
    assert.equal(DEFAULT_SHOP_ITEMS.length, 680);
  });

  it('has zero duplicate ids, names, descriptions, or previewTokens across DEFAULT_SHOP_ITEMS', () => {
    const ids = new Set<string>();
    const names = new Set<string>();
    const namesId = new Set<string>();
    const descriptions = new Set<string>();
    const descriptionsId = new Set<string>();
    const previewTokensByCategory = new Map<string, Set<string>>();

    for (const item of DEFAULT_SHOP_ITEMS) {
      assert.ok(!ids.has(item.id), `Duplicate id: ${item.id}`);
      ids.add(item.id);

      const normEn = item.name.trim().toLowerCase();
      assert.ok(!names.has(normEn), `Duplicate name: ${item.name}`);
      names.add(normEn);

      const normId = item.nameId.trim().toLowerCase();
      assert.ok(!namesId.has(normId), `Duplicate nameId: ${item.nameId}`);
      namesId.add(normId);

      const descEn = item.description.trim().toLowerCase();
      assert.ok(!descriptions.has(descEn), `Duplicate description for ${item.id}: ${item.description}`);
      descriptions.add(descEn);

      const descId = item.descriptionId.trim().toLowerCase();
      assert.ok(!descriptionsId.has(descId), `Duplicate descriptionId for ${item.id}: ${item.descriptionId}`);
      descriptionsId.add(descId);

      const catSet = previewTokensByCategory.get(item.category) ?? new Set<string>();
      assert.ok(
        !catSet.has(item.previewToken),
        `Duplicate previewToken in ${item.category}: ${item.previewToken}`
      );
      catSet.add(item.previewToken);
      previewTokensByCategory.set(item.category, catSet);
    }
  });

  it('resolves distinct visual styles, costumes, crafts, biomes, treatments, universes, and tiers for all 680 items', () => {
    const costumeKeys = new Set<string>();
    const frameKeys = new Set<string>();
    const themeKeys = new Set<string>();
    const danmuKeys = new Set<string>();
    const stickerKeys = new Set<string>();
    const consumableKeys = new Set<string>();

    for (const item of DEFAULT_SHOP_ITEMS) {
      if (item.category === 'mascot_outfit') {
        const costume = getMascotCostumeDef(item.previewToken);
        assert.ok(costume, `Missing mascot costume visual for ${item.id}`);
        costumeKeys.add(
          `${costume.themeGroup}|${costume.headgear}|${costume.neckwear}|${costume.heldProp}|${costume.face.eyeStyle}|${costume.face.mouthStyle}|${costume.palette.accent}`
        );
      } else if (item.category === 'avatar_frame') {
        const frame = getAvatarFrameVisual(item.id, item.previewToken);
        frameKeys.add(`${frame.craftSlug}|${frame.gradientCss}`);
      } else if (item.category === 'profile_theme') {
        const theme = getProfileThemeVisual(item.id, item.previewToken);
        themeKeys.add(`${theme.biomeSlug}|${theme.moodSlug}|${theme.previewBgCss}|${theme.accentHex}`);
      } else if (item.category === 'danmaku_style') {
        const danmu = getDanmakuVisualStyle(item.previewToken);
        assert.ok(danmu, `Missing danmaku visual for ${item.id}`);
        danmuKeys.add(`${danmu.treatmentSlug}|${danmu.sample}|${danmu.subSample}|${danmu.accentColor}`);
      } else if (item.category === 'sticker_pack') {
        const pack = getStickerPackVisual(item.id, item.previewToken);
        stickerKeys.add(
          `${pack.universeSlug}|${pack.editionSlug}|${pack.frameShape}|${pack.badges.join('|')}|${pack.bgGradient}`
        );
      } else if (item.category === 'consumable') {
        const itemVisual = getConsumableVisual(item.id, item.previewToken);
        consumableKeys.add(
          `${itemVisual.familySlug}|${itemVisual.tierSlug}|${itemVisual.tierIndex}|${itemVisual.iconKey}|${itemVisual.badgeTag}|${itemVisual.bgGradient}`
        );
      }
    }

    assert.equal(costumeKeys.size, 115);
    assert.equal(frameKeys.size, 105);
    assert.equal(themeKeys.size, 120);
    assert.equal(danmuKeys.size, 105);
    assert.equal(stickerKeys.size, 110);
    assert.equal(consumableKeys.size, 125);
  });

  it('diversifies shop ordering across categories in All view and prevents consecutive same-family clusters', () => {
    const allSorted = diversifyShopItems(DEFAULT_SHOP_ITEMS, 'all');
    assert.equal(allSorted.length, 680);

    const firstSixCategories = new Set(allSorted.slice(0, 6).map((it) => it.category));
    assert.equal(firstSixCategories.size, 6, 'First 6 items in All view must cover all 6 categories');

    for (const cat of [
      'mascot_outfit',
      'sticker_pack',
      'avatar_frame',
      'profile_theme',
      'danmaku_style',
      'consumable',
    ] as const) {
      const catItems = DEFAULT_SHOP_ITEMS.filter((it) => it.category === cat);
      const arranged = diversifyShopItems(catItems, cat);
      assert.equal(arranged.length, catItems.length);
      for (let i = 1; i < Math.min(arranged.length, 24); i++) {
        assert.notEqual(
          getShopItemFamilyKey(arranged[i]),
          getShopItemFamilyKey(arranged[i - 1]),
          `Consecutive items in ${cat} shared family key ${getShopItemFamilyKey(arranged[i])} at index ${i}`
        );
      }
    }
  });

  it('contains zero keyboard/Unicode emojis across all 680 shop items and KuroShop UI components', () => {
    const emojiRe = /[\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u{1F000}-\u{1FAFF}]/u;

    for (const item of DEFAULT_SHOP_ITEMS) {
      assert.equal(
        emojiRe.test(`${item.name} ${item.nameId} ${item.description} ${item.descriptionId}`),
        false,
        `Found Unicode emoji in shop item ${item.id}`
      );
    }

    const shopUiFiles = [
      'src/pages/ShopPage.tsx',
      'src/components/gamification/ShopCategoryCarousel.tsx',
      'src/components/gamification/ShopItemArtwork.tsx',
      'src/components/gamification/CosmeticVisualPrimitives.tsx',
      'src/components/gamification/StickerPackArt.tsx',
      'src/components/gamification/FrameArtworkSvg.tsx',
      'src/components/gamification/ThemeSceneSvg.tsx',
      'src/components/gamification/DanmakuArtworkSvg.tsx',
      'src/components/gamification/ConsumableArtifactSvg.tsx',
    ];

    for (const relPath of shopUiFiles) {
      const content = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
      assert.equal(
        emojiRe.test(content),
        false,
        `Found Unicode emoji in KuroShop UI file ${relPath}`
      );
    }
  });

  it('renders valid inline overflow-clipped SVG artwork without NaN, undefined, emojis, or data URIs across all 680 catalog items', async () => {
    const { createJiti } = await import('jiti');
    const jitiTsx = createJiti(process.cwd(), { jsx: true });
    const ReactMod = (await jitiTsx.import('react')) as any;
    const React = ReactMod.default ?? ReactMod;
    const ReactDOMServer = (await jitiTsx.import('react-dom/server')) as any;
    const renderToStaticMarkup: (el: any) => string =
      ReactDOMServer.renderToStaticMarkup ?? ReactDOMServer.default.renderToStaticMarkup;
    const { ShopItemArtwork } = (await jitiTsx.import(
      './src/components/gamification/ShopItemArtwork.tsx'
    )) as any;

    const emojiRe = /[\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u{1F000}-\u{1FAFF}]/u;
    const renderedVisualSignatures = new Set<string>();
    const svgOnlySignatures = new Set<string>();

    for (const item of DEFAULT_SHOP_ITEMS) {
      const html = renderToStaticMarkup(
        React.createElement(ShopItemArtwork, {
          itemId: item.id,
          category: item.category,
          previewToken: item.previewToken,
          language: 'id',
        })
      );
      assert.ok(html.length > 0, `Empty markup for ${item.id}`);
      assert.equal(html.includes('NaN'), false, `NaN in markup for ${item.id}`);
      assert.equal(html.includes('undefined'), false, `undefined in markup for ${item.id}`);
      assert.equal(html.includes('data:image/svg+xml'), false, `Unexpected data:image/svg+xml in ${item.id}`);
      assert.equal(html.includes('linear-gradient'), false, `Unexpected linear-gradient in ${item.id}`);
      assert.equal(emojiRe.test(html), false, `Unicode emoji in markup for ${item.id}`);

      const svgTags = [...html.matchAll(/<svg\b[^>]*>/g)].map((m) => m[0]);
      assert.ok(svgTags.length >= 1, `Expected inline <svg> for ${item.id}`);
      for (const svgTag of svgTags) {
        assert.ok(
          svgTag.includes('overflow="hidden"'),
          `Inline SVG must declare overflow="hidden" in ${item.id}: ${svgTag}`
        );
      }

      // Normalize React useId() generated suffixes so we prove actual visual geometry/color uniqueness
      const normalizedVisual = html
        .replace(/id="[^"]+"/g, 'id="__uid__"')
        .replace(/url\(#[^)]+\)/g, 'url(#__uid__)');
      assert.equal(
        renderedVisualSignatures.has(normalizedVisual),
        false,
        `Duplicate rendered visual markup detected for ${item.id} (${item.name})`
      );
      renderedVisualSignatures.add(normalizedVisual);

      const svgOnly = [...html.matchAll(/<svg\b[\s\S]*?<\/svg>/g)]
        .map((m) => m[0])
        .join('||')
        .replace(/id="[^"]+"/g, 'id="__uid__"')
        .replace(/url\(#[^)]+\)/g, 'url(#__uid__)');
      assert.equal(
        svgOnlySignatures.has(svgOnly),
        false,
        `Duplicate pure SVG illustration detected for ${item.id} (${item.name})`
      );
      svgOnlySignatures.add(svgOnly);
    }

    assert.equal(renderedVisualSignatures.size, 680);
    assert.equal(svgOnlySignatures.size, 680);
  });
});

describe('KuroShop Android WebView GPU Tile Safeguards', () => {
  it('contains zero WebView GPU tile corruption triggers across all KuroShop components', () => {
    const shopFiles = [
      'src/pages/ShopPage.tsx',
      'src/components/gamification/ShopCategoryCarousel.tsx',
      'src/components/gamification/ShopItemArtwork.tsx',
      'src/components/gamification/CosmeticVisualPrimitives.tsx',
      'src/components/gamification/StickerPackArt.tsx',
      'src/components/gamification/FrameArtworkSvg.tsx',
      'src/components/gamification/ThemeSceneSvg.tsx',
      'src/components/gamification/DanmakuArtworkSvg.tsx',
      'src/components/gamification/ConsumableArtifactSvg.tsx',
      'src/components/mascot/TakoMascot.tsx',
    ];

    const forbiddenTokens = [
      'decoding="async"',
      'saturate-',
      'drop-shadow',
      'backdrop-blur',
      'mix-blend',
      'active:opacity-',
      'animate-pulse',
      'overflow-hidden',
      'overflow="visible"',
      'will-change',
      'willChange',
      'py-0.2',
      'data:image/svg+xml',
      'SvgBitmapImg',
      'bg-gradient-',
      'linear-gradient',
    ];

    for (const relPath of shopFiles) {
      const content = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
      for (const token of forbiddenTokens) {
        assert.equal(
          content.includes(token),
          false,
          `${relPath} must not contain WebView GPU tile trigger "${token}"`
        );
      }
      if (relPath !== 'src/components/mascot/TakoMascot.tsx') {
        assert.equal(
          content.includes("contain: 'layout style'"),
          false,
          `${relPath} must not use contain: 'layout style' on Shop WebView tiles`
        );
      }
    }
  });
});

describe('ShopCategoryCarousel Leftward Auto-Slide Loop', () => {
  it('defines all 6 KuroShop item categories and a 3-second auto-slide interval', () => {
    assert.equal(SHOP_CAROUSEL_INTERVAL_MS, 3000);
    assert.equal(SHOP_CAROUSEL_SLIDES.length, 6);
    assert.deepEqual(
      SHOP_CAROUSEL_SLIDES.map((s) => s.category),
      [
        'mascot_outfit',
        'sticker_pack',
        'consumable',
        'danmaku_style',
        'profile_theme',
        'avatar_frame',
      ]
    );
  });

  it('advances track slots strictly leftward (increasing slot -> decreasing X%) and loops cleanly', () => {
    let slot = getTrackSlotFromSlideIndex(0); // 0
    assert.equal(slot, 0);
    const visitedSlides: number[] = [getSlideIndexFromTrackSlot(slot)];

    for (let step = 0; step < 6; step++) {
      const next = getNextLeftwardTrackSlot(slot);
      assert.equal(next, slot + 1, 'Expected slot index increment so strip shifts leftward');
      visitedSlides.push(getSlideIndexFromTrackSlot(next));
      slot = next;
    }

    assert.deepEqual(visitedSlides, [0, 1, 2, 3, 4, 5, 0]);
  });
});
