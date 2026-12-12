import SiteShell from '../../src/components/SiteShell';

export default function PrivacyContent() {
  return (
    <SiteShell>
      <div style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '850px', margin: '0 auto', color: '#002169' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge-au" style={{ background: '#F1E6F1', color: '#6F3A73', borderColor: '#894B8D', marginBottom: '12px' }}>
              🔒 SQUARE SECURE ENCRYPTION
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', fontWeight: 800, color: '#002169', marginBottom: '12px' }}>
              Privacy & Data Policy
            </h1>
            <p style={{ color: '#6B7590', fontSize: '1rem' }}>
              Last updated: August 2026 • Cozy Cubs Australia
            </p>
          </div>

          <div className="glass-card" style={{ padding: '36px', borderRadius: '20px', lineHeight: 1.7, fontSize: '0.95rem' }}>
            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>1. Information We Collect</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              When you order custom bedding or upload family photos/artwork to our online studio, we collect your shipping details, email address, and uploaded image files strictly for printing your order.
            </p>

            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>2. Square Payment Security</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              All credit card, Apple Pay, and Afterpay transactions are processed directly through Square Web Payments SDK via 256-bit SSL encryption. Cozy Cubs never stores or sees your credit card credentials.
            </p>

            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>3. Uploaded Artwork & Photo Privacy</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              Your uploaded family photos and children's drawings are used exclusively for fulfilling your specific custom order. We never publish or sell customer photos without explicit written consent.
            </p>

            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>4. Website Analytics</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              We use Google Analytics to understand how visitors use our website, such as which pages are viewed and whether a checkout is completed. Google Analytics uses cookies and collects usage and device information. It does not receive your name, address, card details, or uploaded photos.
            </p>

            <h2 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '10px' }}>5. Privacy Enquiries</h2>
            <p style={{ color: '#445374', marginBottom: '20px' }}>
              For any privacy enquiries, data deletion requests, or questions regarding your personal information, please email our Privacy Officer at <strong>info@cozycubs.au</strong>.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
