import SiteShell from '../../src/components/SiteShell';
import { Truck, Clock } from 'lucide-react';

export default function ShippingContent() {
  return (
    <SiteShell>
      <div style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge-au" style={{ marginBottom: '12px' }}>
              🚚 TRACKED AUSTRALIA-WIDE DELIVERY
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: '12px' }}>
              Shipping Policy &amp; Delivery Timelines
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Every Cozy Cubs order is sent with tracking to your door anywhere in Australia, with free shipping on orders over $120 AUD.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '28px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} color="var(--plum)" /> Delivery Timelines
              </h3>
              <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '10px' }}>
                <strong>Ready-Made Home &amp; Trending Products:</strong> Dispatched promptly with tracked delivery across Australia.
              </p>
              <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                <strong>Custom Bedding Sets:</strong> Each doona cover set is individually printed and sewn to order. Please allow <strong>3–4 weeks</strong> from order to delivery, including production and tracked shipping.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#002169', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={20} color="#894B8D" /> Shipping Rates & Tracking
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.94rem', color: '#445374' }}>
                <li><strong>Free tracked shipping:</strong> On all orders of $120 AUD or more.</li>
                <li><strong>Tracked shipping:</strong> $15 AUD flat rate for orders under $120 AUD.</li>
                <li><strong>Tracking:</strong> You&apos;ll receive a tracking number by email as soon as your order is dispatched.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
