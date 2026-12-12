'use client';

import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, Truck, ShieldCheck, ArrowRight, Sparkles, Check } from 'lucide-react';
import SquarePaymentModal from './SquarePaymentModal';
import SmartImage from './SmartImage';
import { toAnalyticsItem, trackEvent } from '../lib/analytics';
import { calculateTotals, formatMoney, getDiscountLabel, FREE_SHIPPING_THRESHOLD } from '../lib/pricing';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, onClearCart }) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [promoMessage, setPromoMessage] = useState('');
  const [promoOk, setPromoOk] = useState(false);
  const [isCheckingPromo, setIsCheckingPromo] = useState(false);
  const [isSquareModalOpen, setIsSquareModalOpen] = useState(false);

  if (!isOpen) return null;

  const { subtotal, discountAmount, discountLabel, shippingCost, total: finalTotal } = calculateTotals(cartItems, appliedDiscount);

  const freeShippingThreshold = FREE_SHIPPING_THRESHOLD;
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = freeShippingThreshold - subtotal;

  const handleApplyPromo = async () => {
    const code = promoCode.trim();
    if (!code || isCheckingPromo) return;
    setIsCheckingPromo(true);
    try {
      const res = await fetch('/api/discount', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (data.success && data.discount) {
        setAppliedDiscount(data.discount);
        setPromoOk(true);
        setPromoMessage(`🎉 ${data.discount.code} applied – ${getDiscountLabel(data.discount)}`);
      } else {
        setAppliedDiscount(null);
        setPromoOk(false);
        setPromoMessage(`❌ ${data.error || 'That code isn’t valid.'}`);
      }
    } catch {
      setPromoOk(false);
      setPromoMessage('❌ We couldn’t check that code. Please try again.');
    } finally {
      setIsCheckingPromo(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedDiscount(null);
    setPromoCode('');
    setPromoMessage('');
  };

  const handleOpenSquareCheckout = () => {
    trackEvent('begin_checkout', {
      currency: 'AUD',
      value: finalTotal,
      coupon: appliedDiscount?.code,
      items: cartItems.map(toAnalyticsItem)
    });
    setIsSquareModalOpen(true);
  };

  return (
    <>
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(0, 33, 105, 0.65)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'flex-end'
      }}>
        <div style={{
          maxWidth: '460px',
          width: '100%',
          height: '100%',
          background: '#FFFFFF',
          boxShadow: '-8px 0 32px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          animation: 'slideLeft 0.3s ease forwards'
        }}>
          {/* Header */}
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--lilac)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShoppingBag size={22} color="var(--plum)" />
              <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)' }}>Your Cozy Cubs Cart</h3>
              <span style={{
                background: 'var(--plum)',
                color: '#FFFFFF',
                fontSize: '0.75rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '999px'
              }}>
                {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
              </span>
            </div>

            <button onClick={onClose} style={{ cursor: 'pointer', padding: '4px', background: 'transparent', border: 'none' }}>
              <X size={22} color="var(--color-text-muted)" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div style={{ padding: '14px 24px', background: 'var(--plum-soft)', borderBottom: '1px solid var(--line)' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--plum-dark)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={16} /> 
              {subtotal >= freeShippingThreshold 
                ? '🎉 You unlocked FREE shipping across Australia!'
                : `Add ${formatMoney(remainingForFreeShipping)} AUD more for FREE tracked shipping`}
            </div>

            <div style={{ width: '100%', height: '7px', background: 'rgba(184, 84, 59, 0.2)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--plum)', transition: 'width 0.4s ease' }} />
            </div>
          </div>

          {/* Cart Item List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
            {cartItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--color-text-muted)' }}>
                <ShoppingBag size={48} color="var(--line)" style={{ margin: '0 auto 16px' }} />
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '8px' }}>
                  Your Cart is Empty
                </div>
                <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                  Browse our trending finds, home essentials, or design a custom doona cover set.
                </p>
                <button onClick={onClose} className="btn-accent" style={{ fontSize: '0.9rem' }}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      padding: '14px',
                      borderRadius: '14px',
                      border: '1px solid var(--line)',
                      background: 'var(--lilac)'
                    }}
                  >
                    <SmartImage
                      src={item.patternImage || '/images/hero-doona.webp'}
                      alt={item.patternName}
                      width={74}
                      height={74}
                      style={{ width: '74px', height: '74px', borderRadius: '10px', objectFit: 'cover' }}
                    />

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--navy)', lineHeight: 1.3 }}>
                          {item.patternName}
                        </div>
                        <button onClick={() => onRemoveItem(item.id)} style={{ color: '#EF4444', background: 'transparent', border: 'none', cursor: 'pointer', flexShrink: 0 }} aria-label={`Remove ${item.patternName}`}>
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {item.size && item.fabric ? (
                        <div style={{ fontSize: '0.78rem', color: 'var(--text)', marginTop: '4px' }}>
                          🛏️ {item.size}{item.dimensions ? ` (${item.dimensions})` : ''} • {item.fabric}
                        </div>
                      ) : item.variationName ? (
                        <div style={{ fontSize: '0.78rem', color: 'var(--text)', marginTop: '4px' }}>
                          ✨ Option: {item.variationName}
                        </div>
                      ) : null}

                      {item.customText && (
                        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--plum)', marginTop: '2px' }}>
                          ✍️ Name: "{item.customText}" ({item.font})
                        </div>
                      )}

                      {item.backingColor && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                          🎨 Backing: {item.backingColor}
                        </div>
                      )}

                      <div style={{ fontWeight: 800, color: 'var(--navy)', fontSize: '1rem', marginTop: '6px' }}>
                        ${item.price} AUD
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Checkout & Summary Footer */}
          {cartItems.length > 0 && (
            <div style={{
              padding: '20px 24px',
              borderTop: '1px solid #E6E1EA',
              background: '#FFFFFF'
            }}>
              {/* Promo Code Input */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleApplyPromo(); }}
                  placeholder="Promo code"
                  aria-label="Promo code"
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #E6E1EA',
                    fontSize: '0.85rem'
                  }}
                />
                <button
                  onClick={appliedDiscount ? handleRemovePromo : handleApplyPromo}
                  disabled={isCheckingPromo}
                  style={{
                    padding: '8px 14px',
                    background: '#002169',
                    color: '#FFFFFF',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {isCheckingPromo ? 'Checking...' : appliedDiscount ? 'Remove' : 'Apply'}
                </button>
              </div>
              {promoMessage && (
                <div role="status" style={{ fontSize: '0.78rem', fontWeight: 700, marginBottom: '10px', color: promoOk ? '#16A34A' : '#EF4444' }}>
                  {promoMessage}
                </div>
              )}

              {/* Calculations */}
              <div style={{ fontSize: '0.88rem', color: '#445374', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal:</span>
                  <span style={{ fontWeight: 700 }}>{formatMoney(subtotal)} AUD</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#16A34A' }}>
                    <span>Discount ({discountLabel}):</span>
                    <span style={{ fontWeight: 700 }}>-{formatMoney(discountAmount)} AUD</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Tracked Shipping:</span>
                  <span style={{ fontWeight: 700 }}>{shippingCost === 0 ? 'FREE' : `${formatMoney(shippingCost)} AUD`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800, color: '#002169', paddingTop: '8px', borderTop: '1px solid #F7F4F7' }}>
                  <span>Total:</span>
                  <span>{formatMoney(finalTotal)} AUD</span>
                </div>
              </div>

              {/* Square Payment Checkout CTA */}
              <button
                onClick={handleOpenSquareCheckout}
                className="btn-accent"
                style={{
                  width: '100%',
                  fontSize: '1.05rem',
                  padding: '14px',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #006AFF 0%, #0044B3 100%)',
                  boxShadow: '0 6px 18px rgba(0, 106, 255, 0.25)'
                }}
              >
                <span>Checkout with Square</span> <ArrowRight size={18} />
              </button>

              {/* Trust Badges */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '12px', fontSize: '0.75rem', color: '#6B7590' }}>
                <span>🔒 Square SSL</span>
                <span>•</span>
                <span>💳 Cards & Apple Pay</span>
                <span>•</span>
                <span>🇦🇺 Australian Owned</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Square Payment Modal */}
      <SquarePaymentModal
        isOpen={isSquareModalOpen}
        onClose={() => {
          setIsSquareModalOpen(false);
          if (cartItems.length === 0) onClose();
        }}
        cartItems={cartItems}
        discount={appliedDiscount}
        onClearCart={() => {
          onClearCart();
          setAppliedDiscount(null);
          setPromoCode('');
          setPromoMessage('');
        }}
      />
    </>
  );
}
