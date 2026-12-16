'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { useCart } from '../lib/cartStore';

const STORAGE_KEY = 'cc_welcome_offer';
const SHOW_AFTER_MS = 12000;
const SNOOZE_DAYS = 7;
// /customize: visitors there are mid-design (high intent), so don't cover the designer.
const HIDDEN_ON = ['/unsubscribe', '/social-studio', '/data-deletion', '/customize'];
const MOBILE_QUERY = '(max-width: 640px)';

function readState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function writeState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or storage full: the popup may just show again next visit.
  }
}

function shouldShow() {
  const { subscribed, dismissedAt } = readState();
  if (subscribed) return false;
  return !dismissedAt || Date.now() - dismissedAt > SNOOZE_DAYS * 864e5;
}

export default function WelcomeOfferPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');
  const [discount, setDiscount] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isSheet, setIsSheet] = useState(false);
  const inputRef = useRef(null);
  const cardRef = useRef(null);
  const { cartCount, isCartOpen } = useCart();

  const hiddenHere = HIDDEN_ON.some((p) => pathname?.startsWith(p));
  // Never interrupt someone who is already buying (the payment modal is only reachable from the cart).
  const shopping = cartCount > 0 || isCartOpen;

  useEffect(() => {
    if (hiddenHere || shopping || !shouldShow()) return;
    const mobile = window.matchMedia(MOBILE_QUERY).matches;
    setIsSheet(mobile);
    let timeUp = false;
    let scrolled = false;
    const show = () => setOpen((wasOpen) => wasOpen || shouldShow());
    // Mobile shows a small non-blocking bottom sheet, and only once the visitor has engaged
    // (time on page plus some scrolling), to stay clear of Google's intrusive-interstitial rule.
    const maybeShow = () => { if (timeUp && (scrolled || !mobile)) show(); };
    const timer = setTimeout(() => { timeUp = true; maybeShow(); }, SHOW_AFTER_MS);
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.6) { scrolled = true; maybeShow(); }
    };
    // Desktop exit intent: the cursor leaves through the top of the window.
    const onLeave = (e) => { if (e.clientY <= 0) show(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!mobile) document.addEventListener('mouseout', onLeave);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseout', onLeave);
    };
  }, [hiddenHere, shopping]);

  // If the visitor starts shopping while the offer is showing, get out of the way.
  useEffect(() => {
    if (open && shopping) setOpen(false);
  }, [open, shopping]);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    if (!isSheet) inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      // Keep Tab inside the modal dialog (the mobile sheet is non-modal, so it doesn't trap).
      if (e.key === 'Tab' && !isSheet && cardRef.current) {
        const focusable = cardRef.current.querySelectorAll('button:not([disabled]), input:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, isSheet]);

  function close() {
    setOpen(false);
    if (status !== 'done') writeState({ ...readState(), dismissedAt: Date.now() });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
      setDiscount(data.discount || null);
      setStatus('done');
      writeState({ subscribed: true });
      trackEvent('generate_lead', { method: 'welcome_popup' });
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(discount.code);
      setCopied(true);
    } catch {
      // Clipboard blocked: the code is still visible to copy by hand.
    }
  }

  if (!open || hiddenHere) return null;

  return (
    <div
      className={`welcome-pop${isSheet ? ' welcome-pop--sheet' : ''}`}
      role="presentation"
      onMouseDown={(e) => { if (!isSheet && e.target === e.currentTarget) close(); }}
    >
      <div ref={cardRef} className="welcome-pop__card" role="dialog" aria-modal={!isSheet} aria-labelledby="welcome-pop-title">
        <button type="button" className="welcome-pop__close" onClick={close} aria-label="Close">
          <X size={22} />
        </button>

        <div className="welcome-pop__body">
          {status === 'done' ? (
            <div role="status">
              <h2 id="welcome-pop-title" className="welcome-pop__title">You&apos;re in!</h2>
              {discount ? (
                <>
                  <p className="welcome-pop__text">Here&apos;s {discount.label} your first order. Use this code at checkout:</p>
                  <button type="button" className="welcome-pop__code" onClick={copyCode}>
                    {discount.code}
                    <span>{copied ? 'Copied!' : 'Tap to copy'}</span>
                  </button>
                  <p className="welcome-pop__small">We&apos;ve emailed it to you too.</p>
                </>
              ) : (
                <p className="welcome-pop__text">Thanks for joining! Check your inbox. If your code isn&apos;t there, reply to the welcome email and we&apos;ll send it.</p>
              )}
              <button type="button" className="btn-accent welcome-pop__btn" onClick={close}>Start shopping</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 id="welcome-pop-title" className="welcome-pop__title">Get 10% Off Your First Order</h2>
              <p className="welcome-pop__text">Enter your email below to unlock your discount.</p>
              <input
                ref={inputRef}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="welcome-pop__input"
                aria-label="Email address"
                autoComplete="email"
              />
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
              />
              <button type="submit" disabled={status === 'sending'} className="btn-accent welcome-pop__btn">
                {status === 'sending' ? 'Unlocking…' : 'Claim My 10% Off'}
              </button>
              {error && <p role="alert" className="welcome-pop__error">{error}</p>}
              <button type="button" className="welcome-pop__nothanks" onClick={close}>No thanks</button>
            </form>
          )}
        </div>

        <div className="welcome-pop__image" aria-hidden="true" />
      </div>
    </div>
  );
}
