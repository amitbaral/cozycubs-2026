import SiteShell from '../../src/components/SiteShell';

export default function TermsContent() {
  return (
    <SiteShell>
      <div style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '850px', margin: '0 auto', color: '#002169' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge-au" style={{ background: '#F1E6F1', color: '#6F3A73', borderColor: '#894B8D', marginBottom: '12px' }}>
              ⚖️ TERMS OF SERVICE
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 800, color: '#002169', marginBottom: '12px' }}>
              Terms & Conditions
            </h1>
            <p style={{ color: '#6B7590', fontSize: '1rem' }}>
              Effective Date: August 2026 • Cozy Cubs Australia
            </p>
          </div>

          <div className="glass-card" style={{ padding: '36px', borderRadius: '20px', lineHeight: 1.7, fontSize: '0.95rem' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>1. Custom Product Orders</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              All Cozy Cubs doona cover sets are custom made-to-order based on your chosen design pattern, uploaded photo/artwork, custom text spelling, and Australian bed sizing selection.
            </p>

            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>2. Copyright & Intellectual Property</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              By uploading artwork or photos, you confirm that you own the rights to the image or have proper permission to print it for personal use.
            </p>

            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>3. Australian Consumer Law</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              Our products come with guarantees that cannot be excluded under Australian Consumer Law. You are entitled to a replacement or refund for a major defect in materials or workmanship.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
