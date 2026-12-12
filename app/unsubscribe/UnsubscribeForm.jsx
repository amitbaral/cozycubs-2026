'use client';

import { useState } from 'react';

export default function UnsubscribeForm({ email, token }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'done'
  const [error, setError] = useState('');

  if (!email || !token) {
    return (
      <p className="section-text" style={{ margin: '0 auto' }}>
        This link is missing some details. Please use the unsubscribe link from one of our emails, or email{' '}
        <a href="mailto:info@cozycubs.au">info@cozycubs.au</a> and we&rsquo;ll remove you.
      </p>
    );
  }

  if (status === 'done') {
    return (
      <p className="section-text" role="status" style={{ margin: '0 auto' }}>
        <strong>{email}</strong> has been unsubscribed. You&rsquo;ll still get emails about any orders you place.
      </p>
    );
  }

  const unsubscribe = async () => {
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(`/api/newsletter/unsubscribe?${new URLSearchParams({ e: email, t: token })}`, { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
      setStatus('done');
    } catch (err) {
      setError(err.message);
      setStatus('idle');
    }
  };

  return (
    <>
      <p className="section-text" style={{ margin: '0 auto 24px' }}>
        Stop sending newsletter emails to <strong>{email}</strong>?
      </p>
      <button type="button" className="btn-primary" onClick={unsubscribe} disabled={status === 'sending'}>
        {status === 'sending' ? 'Unsubscribing…' : 'Yes, unsubscribe me'}
      </button>
      {error && <p role="alert" style={{ color: '#B91C1C', marginTop: '16px', fontWeight: 600 }}>{error}</p>}
    </>
  );
}
