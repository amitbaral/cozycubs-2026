'use client';

import React, { useState } from 'react';
import SiteShell from '../../src/components/SiteShell';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    orderNumber: '',
    message: '',
    website: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <SiteShell>
      <div style={{ padding: '48px 24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <span className="badge-au" style={{ background: '#F1E6F1', color: '#6F3A73', borderColor: '#894B8D', marginBottom: '12px' }}>
              💌 WE'RE HERE TO HELP
            </span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)', fontWeight: 800, color: '#002169', marginBottom: '12px' }}>
              Contact Cozy Cubs Support
            </h1>
            <p style={{ color: '#6B7590', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem' }}>
              Have questions about photo resolutions, custom sizes, or existing orders? We reply within 1 business day.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px' }}>
            
            {/* Contact Info Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F1E6F1', color: '#894B8D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6B7590', textTransform: 'uppercase' }}>Email Support</div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#002169' }}>info@cozycubs.au</div>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#DBEAFE', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6B7590', textTransform: 'uppercase' }}>Phone Support (Mon-Fri)</div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#002169' }}><a href="tel:+61272395211" style={{ color: 'inherit', textDecoration: 'none' }}>02 7239 5211</a></div>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#DCFCE7', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#6B7590', textTransform: 'uppercase' }}>Australian Customer Support</div>
                  <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#002169' }}>Sydney & Melbourne Design Offices</div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass-card" style={{ padding: '32px', borderRadius: '20px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px 10px' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#DCFCE7', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Send size={26} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', color: '#002169', marginBottom: '8px' }}>Message Received!</h3>
                  <p style={{ color: '#6B7590', fontSize: '0.92rem' }}>
                    Thanks for getting in touch. We&apos;ve emailed you a copy of your message and will reply within 1 business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={{ fontSize: '1.25rem', color: '#002169', marginBottom: '8px' }}>Send Us a Message</h3>
                  
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#445374', marginBottom: '6px' }}>Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #E6E1EA', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#445374', marginBottom: '6px' }}>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@example.com"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #E6E1EA', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-order" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#445374', marginBottom: '6px' }}>Order Reference (optional)</label>
                    <input
                      id="contact-order"
                      type="text"
                      maxLength={60}
                      value={formData.orderNumber}
                      onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                      placeholder="From your confirmation email"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #E6E1EA', outline: 'none' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#445374', marginBottom: '6px' }}>Message *</label>
                    <textarea
                      required
                      rows={4}
                      maxLength={5000}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can we help you today?"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1.5px solid #E6E1EA', outline: 'none', resize: 'vertical' }}
                    />
                  </div>

                  {/* Honeypot: hidden from people, filled in by spam bots */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                  />

                  {error && <p role="alert" style={{ color: '#B91C1C', fontSize: '0.88rem' }}>{error}</p>}

                  <button type="submit" disabled={sending} className="btn-accent" style={{ marginTop: '8px', justifyContent: 'center' }}>
                    {sending ? 'Sending...' : <>Send Inquiry <Send size={16} /></>}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </SiteShell>
  );
}
