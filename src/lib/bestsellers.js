import { CUSTOM_PHOTO_ITEM_ID, isBeddingProduct } from './variations.js';

/**
 * Manually pinned Square item IDs that always surface at the top of Best Sellers.
 * Add any Square Catalog Item ID here in priority order to feature specific hero items.
 */
export const PINNED_BEST_SELLER_IDS = [
  CUSTOM_PHOTO_ITEM_ID // Custom Designed Personalized Family Photo Doona Cover Set
];

// Proven top-selling AU custom bedding themes shared across the supplier catalog.
const THEME_RULES = [
  {
    bucket: 'custom-photo',
    weight: 120,
    badge: 'Top Gift Pick',
    pattern: /family photo|personal photo|custom photo|photo doona|picture doona|design your own|custom design/i
  },
  {
    bucket: 'kids-artwork',
    weight: 112,
    badge: 'Top Gift Pick',
    pattern: /artwork|drawing|child.?s art|kids.? art/i
  },
  {
    bucket: 'construction',
    weight: 96,
    pattern: /construction|excavator|bulldozer|digger|tractor|truck|fire ?truck/i
  },
  {
    bucket: 'dinosaur',
    weight: 95,
    pattern: /dino|t-?rex|jurassic|triceratops|dragon/i
  },
  {
    bucket: 'sports',
    weight: 94,
    pattern: /basketball|soccer|football|rugby|afl|motocross|dirt ?bike|baseball|cricket|sport|skate/i
  },
  {
    bucket: 'pets',
    weight: 90,
    pattern: /pet portrait|dog|puppy|cat\b|cats\b|kitten|fur|paw/i
  },
  {
    bucket: 'unicorn-mermaid',
    weight: 88,
    pattern: /unicorn|mermaid|rainbow|fairy|princess|butterfly/i
  },
  {
    bucket: 'ocean-fishing',
    weight: 86,
    pattern: /fishing|camping|shark|whale|ocean|beach|surf|reef|turtle/i
  },
  {
    bucket: 'aussie-wildlife',
    weight: 85,
    pattern: /koala|kangaroo|australian|aussie|wattle|outback|eucalyptus/i
  },
  {
    bucket: 'winter-luxe',
    weight: 84,
    pattern: /mink|velvet|shaggy|flannel|hooded blanket|sherpa/i
  },
  {
    bucket: 'trending-prints',
    weight: 82,
    pattern: /tie[- ]?dye|tye[- ]?dye|marble|leopard|cow ?print|cow pattern|highland cow|dream ?catcher|tree of life|space|galaxy|astronaut/i
  }
];

const PERSONALISED_NAME_RE = /personali[sz]ed|custom name|your name|with name|monogram/i;

export function normalizeSalesKey(name = '') {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function getSalesCount(product, salesCounts = {}) {
  if (!product || !salesCounts) return 0;
  const byId = Number(salesCounts[product.id] || 0);
  if (byId > 0) return byId;
  if (Array.isArray(product.variations)) {
    const varSum = product.variations.reduce((sum, v) => sum + Number(salesCounts[v.id] || 0), 0);
    if (varSum > 0) return varSum;
  }
  const byName = Number(salesCounts[normalizeSalesKey(product.name)] || 0);
  return byName > 0 ? byName : 0;
}

export function getThemeBucket(product) {
  if (!product) return 'other';
  if (product.id === CUSTOM_PHOTO_ITEM_ID) return 'custom-photo';
  const text = `${product.name || ''} ${product.description || ''}`;
  for (const rule of THEME_RULES) {
    if (rule.pattern.test(text)) return rule.bucket;
  }
  return isBeddingProduct(product) ? 'bedding-other' : 'ready-made';
}

/**
 * Scores a product for Best Sellers / Most Popular ordering.
 * Combines: (1) manual pinned hero IDs, (2) live Square order counts,
 * (3) proven AU custom-bedding best-seller themes & personalisation signals.
 */
export function scoreProductPopularity(product, salesCounts = {}) {
  if (!product) return -1;

  let score = 0;

  // 1. Pinned hero items always lead in explicit order.
  const pinnedIndex = PINNED_BEST_SELLER_IDS.indexOf(product.id);
  if (pinnedIndex !== -1) {
    score += 5000 - pinnedIndex * 100;
  }

  // 2. Real Square order volume dominates automatically as orders accumulate.
  const unitsSold = getSalesCount(product, salesCounts);
  if (unitsSold > 0) {
    score += Math.min(unitsSold, 500) * 200;
  }

  // 3. Proven supplier & AU custom-bedding theme demand.
  const text = `${product.name || ''} ${product.description || ''}`;
  let matchedThemeWeight = 0;
  for (const rule of THEME_RULES) {
    if (rule.pattern.test(text)) {
      matchedThemeWeight = Math.max(matchedThemeWeight, rule.weight);
    }
  }
  score += matchedThemeWeight;

  // Personalised name designs consistently outperform generic prints.
  if (PERSONALISED_NAME_RE.test(text)) {
    score += 24;
  }

  // Prefer flagship bedding sets and items with real product photography.
  if (isBeddingProduct(product)) {
    score += 18;
  }
  if (product.previewUrl) {
    score += 25;
  } else {
    score -= 100;
  }

  // Slight boost for products with valid pricing ready to buy.
  if (typeof product.minPriceAUD === 'number' && product.minPriceAUD > 0) {
    score += 10;
  }

  return score;
}

/**
 * Selects the top Best Sellers from a catalog list.
 * When `diverse` is true (e.g. homepage showcase), limits items per theme bucket first
 * so shoppers see a balanced mix of winning themes instead of near-duplicates.
 */
export function selectBestSellers(
  products = [],
  { limit = 8, diverse = true, maxPerTheme = 1, salesCounts = {}, beddingOnly = true } = {}
) {
  const pool = (products || []).filter((p) => {
    if (!p || !p.id) return false;
    if (beddingOnly && !isBeddingProduct(p) && !PINNED_BEST_SELLER_IDS.includes(p.id) && getSalesCount(p, salesCounts) === 0) {
      return false;
    }
    return true;
  });

  const ranked = [...pool]
    .map((product) => ({
      product,
      score: scoreProductPopularity(product, salesCounts),
      bucket: getThemeBucket(product)
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return String(b.product.updatedAt || '').localeCompare(String(a.product.updatedAt || ''));
    });

  if (!diverse) {
    return ranked.slice(0, limit).map((entry) => entry.product);
  }

  const picked = [];
  const overflow = [];
  const bucketCounts = new Map();

  for (const entry of ranked) {
    if (picked.length >= limit) break;
    const count = bucketCounts.get(entry.bucket) || 0;
    const isPinned = PINNED_BEST_SELLER_IDS.includes(entry.product.id);
    if (isPinned || count < maxPerTheme) {
      picked.push(entry.product);
      bucketCounts.set(entry.bucket, count + 1);
    } else {
      overflow.push(entry.product);
    }
  }

  // Backfill if the catalog has fewer distinct theme buckets than `limit`.
  for (const product of overflow) {
    if (picked.length >= limit) break;
    picked.push(product);
  }

  return picked;
}

export function sortProducts(products = [], sortBy = 'popular', salesCounts = {}) {
  const list = [...(products || [])];
  if (sortBy === 'price-asc') {
    return list.sort((a, b) => (a.minPriceAUD ?? Number.POSITIVE_INFINITY) - (b.minPriceAUD ?? Number.POSITIVE_INFINITY));
  }
  if (sortBy === 'price-desc') {
    return list.sort((a, b) => (b.minPriceAUD ?? -1) - (a.minPriceAUD ?? -1));
  }
  if (sortBy === 'newest') {
    return list.sort((a, b) =>
      String(b.createdAt || b.updatedAt || '').localeCompare(String(a.createdAt || a.updatedAt || ''))
    );
  }
  // Default: Most Popular
  return list.sort((a, b) => {
    const diff = scoreProductPopularity(b, salesCounts) - scoreProductPopularity(a, salesCounts);
    if (diff !== 0) return diff;
    return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
  });
}

/** Honest, non-spammy popularity badge for a top-ranked product. */
export function getBestSellerBadge(product, rankIndex = -1, salesCounts = {}) {
  if (!product) return null;
  if (rankIndex === 0) return '#1 Best Seller';
  const bucket = getThemeBucket(product);
  if (rankIndex > 0 && rankIndex <= 2) {
    return bucket === 'kids-artwork' || bucket === 'custom-photo' ? 'Top Gift Pick' : 'Most Popular';
  }
  if (rankIndex > 2 && rankIndex < 8) {
    return 'Best Seller';
  }
  if (PINNED_BEST_SELLER_IDS.includes(product.id) || getSalesCount(product, salesCounts) > 0) {
    return 'Best Seller';
  }
  return null;
}
