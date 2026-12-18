'use client';

// Replaces the root layout when it fails, so it carries its own document and inline styles.
export default function GlobalError({ error, retry }) {
  return (
    <html lang="en-AU">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#F7F3EE', color: '#002169', fontFamily: 'system-ui, sans-serif', padding: '24px' }}>
        <title>Something went wrong | Cozy Cubs Australia</title>
        <div style={{ textAlign: 'center', maxWidth: '520px' }}>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Something went wrong on our side</h1>
          <p style={{ color: '#445374', lineHeight: 1.6 }}>
            Please try again in a moment. If you were in the middle of paying, check your email for a receipt first.
          </p>
          <p style={{ marginTop: '24px', display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => retry()} style={{ background: '#894B8D', color: '#FFFFFF', border: 0, borderRadius: '999px', padding: '14px 26px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}>
              Try again
            </button>
            <a href="/" style={{ color: '#002169', fontWeight: 700, padding: '14px 12px' }}>Back to home</a>
          </p>
          {error?.digest && <p style={{ fontSize: '0.78rem', color: '#6B7590', marginTop: '24px' }}>Error reference: {error.digest}</p>}
        </div>
      </body>
    </html>
  );
}
