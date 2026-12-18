import SiteShell from '../src/components/SiteShell';

// Overrides the layout's "index, follow" so 404s carry a single, consistent robots tag.
export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <SiteShell>
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center', maxWidth: '640px' }}>
        <span className="section-label" style={{ justifyContent: 'center' }}>404</span>
        <h1 className="section-title">We couldn&rsquo;t find that page</h1>
        <p className="section-text" style={{ margin: '0 auto 28px' }}>
          The link may be old, or the product may no longer be available. Everything we currently sell is in the shop.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/collections" className="btn-primary">Shop all products</a>
          <a href="/customize" className="btn-accent">Design custom bedding</a>
          <a href="/contact" className="btn-outline">Contact us</a>
        </div>
      </div>
    </SiteShell>
  );
}
