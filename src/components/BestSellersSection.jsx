'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Flame, Sparkles } from 'lucide-react';
import { BearCub } from './Brand';
import SmartImage from './SmartImage';
import { productPath } from '../lib/productUrl';
import { isBeddingProduct } from '../lib/variations';
import { getBestSellerBadge, selectBestSellers } from '../lib/bestsellers';

const ADVANTAGE_PILLS = [
  'Instant live print preview before you pay',
  '6 reverse backing colours (never stuck with plain white)',
  '7 Australian sizes · Cot to Super King',
  '30-day free reprint guarantee'
];

export default function BestSellersSection({ products = [], fallbackProducts = [], scrollToCustomizer }) {
  const items = products.length > 0
    ? products.slice(0, 8)
    : selectBestSellers(fallbackProducts, { limit: 8, diverse: true });

  if (items.length === 0) return null;

  return (
    <section id="best-sellers" className="section best-sellers" style={{ scrollMarginTop: '100px' }}>
      <div className="container">
        <div className="section-head section-head--split" style={{ marginBottom: '32px' }}>
          <div>
            <span className="section-label">
              <Flame size={16} /> Most Popular <BearCub size={18} />
            </span>
            <h2 className="section-title">Best Selling Custom Bedding</h2>
            <p className="section-text" style={{ maxWidth: '620px' }}>
              The personalised photo, kids&apos; artwork and custom-name doona covers Aussie families order most — preview your design live before checkout.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="/collections/best-sellers" className="btn-outline" style={{ textDecoration: 'none' }}>
              View All Best Sellers <ArrowRight size={18} />
            </a>
            {scrollToCustomizer && (
              <button type="button" onClick={scrollToCustomizer} className="btn-accent">
                <Sparkles size={16} /> Upload Your Photo
              </button>
            )}
          </div>
        </div>

        <div className="best-sellers__grid">
          {items.map((product, index) => {
            const bedding = isBeddingProduct(product);
            const href = productPath(product);
            const badge = getBestSellerBadge(product, index) || 'Best Seller';
            const isHeroRank = index === 0;

            return (
              <article key={product.id} className="product-card best-sellers__card">
                <a href={href} className="product-card__img" style={{ display: 'block' }} aria-label={`View ${product.name}`}>
                  <SmartImage
                    src={product.previewUrl || '/images/custom-doona-kpop.webp'}
                    alt={product.name}
                    width={384}
                    height={384}
                  />
                  <span className={`bestseller-badge${isHeroRank ? ' bestseller-badge--top' : ''}`}>
                    {isHeroRank && <Flame size={13} />}
                    {badge}
                  </span>
                </a>

                <div className="product-card__body">
                  <h3 className="product-card__title">
                    <a href={href} style={{ textDecoration: 'none' }}>{product.name}</a>
                  </h3>
                  {bedding && (
                    <div className="best-sellers__meta">
                      Cot–Super King · Cotton or Polyester
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: 'auto', paddingTop: '14px' }}>
                    <div>
                      <span style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', display: 'block', lineHeight: 1.1 }}>
                        {bedding ? 'From' : 'Price'}
                      </span>
                      <span className="product-card__price">
                        {product.minPriceAUD != null ? `$${product.minPriceAUD}` : '—'}
                      </span>
                    </div>

                    {bedding ? (
                      <Link
                        href={`/customize?product=${encodeURIComponent(product.id)}`}
                        className="btn-outline"
                        style={{ padding: '10px 16px', fontSize: '0.88rem', textDecoration: 'none' }}
                      >
                        Personalise <ArrowRight size={15} />
                      </Link>
                    ) : (
                      <a href={href} className="btn-accent" style={{ padding: '10px 16px', fontSize: '0.88rem', textDecoration: 'none' }}>
                        Shop Now
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <ul className="best-sellers__trust" aria-label="Cozy Cubs bedding benefits">
          {ADVANTAGE_PILLS.map((label) => (
            <li key={label}>
              <Check size={16} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
