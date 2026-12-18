import SiteShell from '../../src/components/SiteShell';
import { SITE_URL } from '../../src/lib/site';
import { getProduct } from '../../src/lib/catalog';
import { CUSTOM_PHOTO_ITEM_ID, getVariationOptions } from '../../src/lib/variations';
import { AU_BED_SIZES, FABRIC_OPTIONS } from '../../src/data/sampleData';

export const revalidate = 3600;

const URL = `${SITE_URL}/custom-doona-cover`;

export const metadata = {
  title: 'Custom Doona Covers Australia – Design Your Own | Cozy Cubs',
  description:
    'Custom doona covers made in every Australian bed size. Upload a photo, kids’ drawing or name, preview it free and choose polyester or 100% cotton. Free tracked shipping over $120.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'Custom Doona Covers Australia | Cozy Cubs',
    description: 'Design your own custom doona cover set with any photo or artwork. Cot to Super King.',
    url: URL,
    siteName: 'Cozy Cubs Australia',
    type: 'website',
  },
};

const FAQS = [
  {
    q: 'How much does a custom doona cover cost in Australia?',
    a: 'Cozy Cubs custom doona cover sets start from the price shown above for a Cot size, with prices rising by bed size and fabric. Every set includes matching printed pillowcase(s), and shipping is free and tracked on orders over $120.',
  },
  {
    q: 'What sizes do your custom doona covers come in?',
    a: 'All seven Australian bed sizes: Cot, Single, King Single, Double, Queen, King and Super King. These are Australian dimensions, not UK or US sizes.',
  },
  {
    q: 'Can I put a photo or my child’s drawing on a doona cover?',
    a: 'Yes. Upload any photo, artwork or logo in our online designer, add a name, and preview exactly how it will print before you order.',
  },
  {
    q: 'Which fabric is best for a custom printed doona cover?',
    a: 'Premium polyester gives the most vivid, fade-resistant photo prints and is easy care. 100% cotton is natural and breathable, ideal for warmer Australian nights.',
  },
  {
    q: 'How long does a custom doona cover take to arrive?',
    a: 'Each set is made to order and delivered with tracking, usually within 3–4 weeks of ordering.',
  },
  {
    q: 'What if my doona cover arrives faulty or misprinted?',
    a: 'Report it within 30 days and we will reprint it free of charge.',
  },
];

async function getPricing() {
  try {
    const product = await getProduct(CUSTOM_PHOTO_ITEM_ID);
    const options = getVariationOptions(product?.variations || []);
    if (options.isEmpty) return null;
    const rows = options.sizes.map((s) => {
      const prices = FABRIC_OPTIONS.map((f) => options.find(s.id, f.id)?.priceAUD).filter((p) => typeof p === 'number');
      return { ...s, from: prices.length ? Math.min(...prices) : null };
    });
    const all = rows.map((r) => r.from).filter((p) => p !== null);
    return all.length ? { rows, low: Math.min(...all), high: Math.max(...all) } : null;
  } catch (err) {
    console.error('custom-doona-cover: could not load pricing', err);
    return null;
  }
}

const aud = (n) => `$${n.toFixed(2)}`;

const h2 = { fontSize: '1.8rem', fontWeight: 800, color: '#002169', margin: '48px 0 16px' };
const cell = { padding: '12px 14px', borderBottom: '1px solid #E6E8F0', textAlign: 'left' };

export default async function CustomDoonaCoverPage() {
  const pricing = await getPricing();
  const sizeRows = pricing?.rows || AU_BED_SIZES.map((s) => ({ ...s, from: null }));

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Custom Doona Cover Set',
    description: metadata.description,
    brand: { '@type': 'Brand', name: 'Cozy Cubs' },
    url: URL,
    ...(pricing && {
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'AUD',
        lowPrice: pricing.low.toFixed(2),
        highPrice: pricing.high.toFixed(2),
        offerCount: pricing.rows.length,
        availability: 'https://schema.org/InStock',
      },
    }),
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Custom Doona Covers', item: URL },
    ],
  };

  return (
    <SiteShell>
      {[productSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', color: '#33405C', lineHeight: 1.65 }}>
          <header style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#002169', marginBottom: '16px' }}>
              Custom Doona Covers Australia
            </h1>
            <p style={{ fontSize: '1.15rem', maxWidth: '700px', margin: '0 auto 24px' }}>
              Design your own doona cover with any photo, kids&rsquo; drawing or name.
              {pricing && <> Sets from <strong>{aud(pricing.low)} AUD</strong>,</>} made to order in every
              Australian bed size, with a free print preview before you buy.
            </p>
            <a href="/customize" className="btn btn-primary" style={{ display: 'inline-block', padding: '14px 28px', borderRadius: '999px', background: '#894B8D', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
              Start designing your doona cover
            </a>
          </header>

          <h2 style={h2}>How it works</h2>
          <ol>
            <li><strong>Upload</strong> a photo, artwork or logo, or pick one of our patterns.</li>
            <li><strong>Personalise</strong> with a name and preview the print on your bed size.</li>
            <li><strong>Choose</strong> premium polyester or 100% cotton.</li>
            <li><strong>Receive</strong> your made-to-order set with tracked delivery in about 3&ndash;4 weeks.</li>
          </ol>

          <h2 style={h2}>Australian sizes and prices</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={cell}>Size</th>
                  <th style={cell}>Dimensions</th>
                  <th style={cell}>Pillowcases</th>
                  {pricing && <th style={cell}>From (AUD)</th>}
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((s) => (
                  <tr key={s.id}>
                    <td style={cell}>{s.name}</td>
                    <td style={cell}>{s.dimensions}</td>
                    <td style={cell}>{s.pillowcases}</td>
                    {pricing && <td style={cell}>{s.from !== null ? aud(s.from) : '—'}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Not sure which size? See our <a href="/size-guide">bedding size guide</a>.</p>

          <h2 style={h2}>Fabric options</h2>
          <ul>
            {FABRIC_OPTIONS.map((f) => (
              <li key={f.id}><strong>{f.name}</strong>: {f.desc}</li>
            ))}
          </ul>

          <h2 style={h2}>Delivery, proofs and reprints</h2>
          <ul>
            <li>Free tracked shipping on orders over $120. See <a href="/shipping">shipping</a>.</li>
            <li>Preview your exact print in the designer before ordering.</li>
            <li>Faulty or misprinted? Report it within 30 days for a free reprint. See <a href="/returns">returns</a>.</li>
          </ul>

          <h2 style={h2}>Custom doona cover FAQs</h2>
          {FAQS.map((f) => (
            <details key={f.q} style={{ borderBottom: '1px solid #E6E8F0', padding: '12px 0' }}>
              <summary style={{ fontWeight: 700, cursor: 'pointer', color: '#002169' }}>{f.q}</summary>
              <p style={{ margin: '8px 0 0' }}>{f.a}</p>
            </details>
          ))}

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <a href="/customize" style={{ display: 'inline-block', padding: '14px 28px', borderRadius: '999px', background: '#894B8D', color: '#fff', fontWeight: 700, textDecoration: 'none' }}>
              Design your custom doona cover
            </a>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
