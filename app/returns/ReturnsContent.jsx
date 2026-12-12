import SiteShell from '../../src/components/SiteShell';
import { ShieldCheck, RefreshCw } from 'lucide-react';

export default function ReturnsContent() {
  return (
    <SiteShell>
      <div style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge-au" style={{ marginBottom: '12px' }}>
              🛡️ QUALITY GUARANTEE
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 700, color: 'var(--navy)', marginBottom: '12px' }}>
              30-Day Quality Guarantee &amp; Return Policy
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              We stand behind every home product, trending find, and custom quilt cover set we deliver across Australia.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '28px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={22} color="#16A34A" /> Faulty or Damaged Items Guarantee
              </h3>
              <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: 1.6 }}>
                If any item arrives faulty, damaged in transit, or with a manufacturing defect, notify us within 30 days of receiving your order and we will arrange a free replacement or refund.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '28px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#002169', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={22} color="#894B8D" /> Returns for Custom & Personalized Items
              </h3>
              <p style={{ color: '#445374', fontSize: '0.94rem', lineHeight: 1.6 }}>
                Because each item is custom printed with your specific names, photos, or sizing choices, we cannot accept returns for change of mind or customer spelling errors. Please carefully review your print preview and name spelling prior to checkout!
              </p>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
