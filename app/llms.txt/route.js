import { CATEGORIES } from '../../src/data/categories';
import { SITE_URL } from '../../src/lib/site';

// llms.txt (https://llmstxt.org): a plain-text summary of the store for AI assistants.
// Facts here must match the site copy (shipping, sizes, fabrics, guarantee, returns).
export const dynamic = 'force-static';

const BEDDING_SLUGS = new Set([
  'kids-artwork-doona-covers',
  'custom-photo-doona-covers',
  'personalised-name-doona-covers',
]);

function link(c) {
  return `- [${c.name}](${SITE_URL}/collections/${c.slug}): ${c.description}`;
}

export function GET() {
  const custom = CATEGORIES.filter((c) => BEDDING_SLUGS.has(c.slug));
  const others = CATEGORIES.filter((c) => !BEDDING_SLUGS.has(c.slug));

  const body = `# Cozy Cubs Australia

> Australian online store for custom, made-to-order doona cover (quilt cover) sets. Customers can print their child's drawing, a family photo or a name. We also sell themed kids' bedding, personalised gifts, and home and trending products. We ship within Australia only.

## Custom bedding
- Upload a child's artwork, a photo or a name in the online designer: ${SITE_URL}/customize
- Every Australian bed size, from Cot to Super King, with matching pillowcases
- Fabrics: Premium Polyester (bright colours) or 100% Cotton (breathable)
- Made to order and delivered in 3–4 weeks

## Key collections
${custom.map(link).join('\n')}

## Other collections
${others.map(link).join('\n')}

## Shipping and returns
- Tracked delivery to every Australian state and territory. Free shipping on orders over $120 AUD.
- 30-day quality guarantee on every order
- Custom and personalised items can't be returned for change of mind
- Shipping: ${SITE_URL}/shipping
- Returns: ${SITE_URL}/returns
- Size guide: ${SITE_URL}/size-guide
- FAQ: ${SITE_URL}/faq
- Contact: ${SITE_URL}/contact
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
