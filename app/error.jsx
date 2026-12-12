'use client';

import { useEffect } from 'react';

export default function Error({ error, retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--lilac)', padding: '48px 24px' }}>
      <div style={{ textAlign: 'center', maxWidth: '560px' }}>
        <a href="/" aria-label="Cozy Cubs Australia home" style={{ display: 'inline-block', marginBottom: '24px' }}>
          <img src="/logo.webp" alt="Cozy Cubs Australia" width="180" height="123" style={{ margin: '0 auto' }} />
        </a>
        <h1 className="section-title">Something went wrong on our side</h1>
        <p className="section-text" style={{ margin: '0 auto 12px' }}>
          Sorry about that. Please try again in a moment.
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '28px' }}>
          If you were in the middle of paying, check your email for a receipt before trying again so you aren&rsquo;t charged twice.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" className="btn-primary" onClick={() => retry()}>Try again</button>
          <a href="/" className="btn-outline">Back to home</a>
          <a href="/contact" className="btn-outline">Contact us</a>
        </div>
        {error?.digest && (
          <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '24px' }}>Error reference: {error.digest}</p>
        )}
      </div>
    </main>
  );
}
