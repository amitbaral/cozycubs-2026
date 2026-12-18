import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BearCub } from './Brand';
import SmartImage from './SmartImage';

const HERO_IMAGE = '/images/hero-doona.webp';

const themes = [
  ['Best Sellers', 'best-sellers'],
  ['Names', 'personalised-name-doona-covers'],
  ['Photos', 'custom-photo-doona-covers'],
  ['Kids’ drawings', 'kids-artwork-doona-covers'],
  ['Pets', 'pet-quilt-covers'],
  ['Sports', 'sports-doona-covers']
];

export default function Hero({ scrollToCustomizer, onSelectDepartment }) {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <span className="section-label">
            Personalised doona covers <BearCub size={18} />
          </span>
          <h1 className="hero__title">
            Their art. Their name. Their very own bedding.
          </h1>
          <p className="hero__text">
            Turn a favourite photo or a child’s drawing into a doona cover. Add a name and preview the design before you order.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
            <button onClick={scrollToCustomizer} className="btn-primary">
              <Sparkles size={18} /> Create my bedding
            </button>
            <button onClick={() => onSelectDepartment('bedding')} className="btn-outline">
              Browse bedding <ArrowRight size={18} />
            </button>
          </div>

          <div style={{ borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', marginBottom: '10px' }}>
              Made to order · Allow 3–4 weeks for delivery
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {themes.map(([label, slug]) => (
                <a key={slug} href={`/collections/${slug}`} className="filter-pill" style={{ textDecoration: 'none' }}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__media">
          <SmartImage
            src={HERO_IMAGE}
            alt="Personalised doona cover by Cozy Cubs Australia"
            className="hero__img"
            width={1200}
            height={1200}
            sizes="(max-width: 991px) 100vw, 660px"
            preload
          />
          <div className="hero__badge" aria-hidden="true">
            <svg className="ring" viewBox="0 0 100 100">
              <defs>
                <path id="hero-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="9.8" fontWeight="700" letterSpacing="2.6" fill="currentColor">
                <textPath href="#hero-ring">DESIGN YOUR OWN • COZY CUBS •</textPath>
              </text>
            </svg>
            <BearCub size={40} strokeWidth={1.7} />
          </div>
        </div>
      </div>
    </section>
  );
}
