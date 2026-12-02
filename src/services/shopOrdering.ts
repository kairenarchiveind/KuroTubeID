import { ShopCategory, ShopItemDoc } from '../types';
import { getMascotCostumeDef } from '../components/mascot/costumeCatalog';

const CATEGORY_ROUND_ROBIN_ORDER: ShopCategory[] = [
  'mascot_outfit',
  'sticker_pack',
  'avatar_frame',
  'profile_theme',
  'danmaku_style',
  'consumable',
];

export function getShopItemFamilyKey(item: ShopItemDoc): string {
  if (item.category === 'mascot_outfit') {
    const costume = getMascotCostumeDef(item.id) || getMascotCostumeDef(item.previewToken);
    if (costume) return `${costume.themeGroup}:${costume.headgear}`;
    return item.id;
  }

  const parts = item.id.split('_');
  if (parts.length >= 3) {
    // Strip category prefix and trailing craft/mood/treatment/edition/tier token
    return parts.slice(1, -1).join('_');
  }
  return item.id;
}

function getShopItemVariantKey(item: ShopItemDoc): string {
  if (item.category === 'mascot_outfit') {
    const costume = getMascotCostumeDef(item.id) || getMascotCostumeDef(item.previewToken);
    return costume?.themeGroup || item.id;
  }
  const parts = item.id.split('_');
  if (parts.length >= 3) {
    return parts[parts.length - 1];
  }
  return item.id;
}

/**
 * Diversifies shop items so adjacent cards never show the same family/series/biome/theme
 * back-to-back, and rotates across all 6 item categories when viewing "Semua / All".
 */
function interleaveByFamily(items: ShopItemDoc[]): ShopItemDoc[] {
  if (items.length <= 2) return items.slice();

  // Sort deterministically by variant first, then family, then id so round-robin rotates variants cleanly too
  const sorted = items.slice().sort((a, b) => {
    const va = getShopItemVariantKey(a);
    const vb = getShopItemVariantKey(b);
    if (va !== vb) return va.localeCompare(vb);
    return a.id.localeCompare(b.id);
  });

  const buckets = new Map<string, ShopItemDoc[]>();
  const bucketOrder: string[] = [];

  for (const item of sorted) {
    const famKey =
      item.category === 'mascot_outfit'
        ? getMascotCostumeDef(item.id)?.themeGroup || 'classic'
        : getShopItemFamilyKey(item);
    let list = buckets.get(famKey);
    if (!list) {
      list = [];
      buckets.set(famKey, list);
      bucketOrder.push(famKey);
    }
    list.push(item);
  }

  const result: ShopItemDoc[] = [];
  let round = 0;
  while (result.length < items.length) {
    let addedInRound = false;
    for (let i = 0; i < bucketOrder.length; i++) {
      const key = bucketOrder[(i + round) % bucketOrder.length];
      const list = buckets.get(key)!;
      if (list.length > 0) {
        result.push(list.shift()!);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return result;
}

export function diversifyShopItems(
  items: ShopItemDoc[],
  categoryFilter: 'all' | ShopCategory
): ShopItemDoc[] {
  if (items.length <= 1) return items.slice();

  if (categoryFilter !== 'all') {
    return interleaveByFamily(items);
  }

  const byCategory = new Map<ShopCategory, ShopItemDoc[]>();
  for (const cat of CATEGORY_ROUND_ROBIN_ORDER) {
    byCategory.set(cat, []);
  }

  for (const item of items) {
    const arr = byCategory.get(item.category);
    if (arr) {
      arr.push(item);
    }
  }

  for (const cat of CATEGORY_ROUND_ROBIN_ORDER) {
    byCategory.set(cat, interleaveByFamily(byCategory.get(cat)!));
  }

  const combined: ShopItemDoc[] = [];
  let remaining = items.length;
  let round = 0;
  while (remaining > 0) {
    let progressed = false;
    for (let i = 0; i < CATEGORY_ROUND_ROBIN_ORDER.length; i++) {
      const cat = CATEGORY_ROUND_ROBIN_ORDER[(i + round) % CATEGORY_ROUND_ROBIN_ORDER.length];
      const list = byCategory.get(cat)!;
      if (list.length > 0) {
        combined.push(list.shift()!);
        remaining -= 1;
        progressed = true;
      }
    }
    if (!progressed) break;
    round += 1;
  }

  return combined;
}
