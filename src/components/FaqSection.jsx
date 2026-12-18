'use client';

import React, { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { BearCub } from './Brand';
import { FAQS } from '../data/sampleData';

// headingLevel: 'h1' on the standalone /faq page, 'h2' where the section is embedded (homepage).
export default function FaqSection({ headingLevel = 'h2' }) {
  const [openIdx, setOpenIdx] = useState(0);
  const Heading = headingLevel;

  return (
    <section id="faq" className="section section--lilac" style={{ scrollMarginTop: '110px' }}>
      <BearCub className="paw-bg" size={140} style={{ bottom: '50px', left: '3%', transform: 'rotate(-15deg)' }} />
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '56px', alignItems: 'start' }}>
        <div>
          <span className="section-label">FAQs <BearCub size={18} /></span>
          <Heading className="section-title">
            {headingLevel === 'h1' ? 'Custom Doona Cover FAQs' : <>Questions? We&apos;ve Got Answers</>}
          </Heading>
          <p className="section-text" style={{ marginBottom: '30px' }}>
            Printing, sizing, care and delivery. If you can&apos;t find what you need, our team is happy to help.
          </p>
          <a href="/contact" className="btn-accent">Contact Us <ArrowRight size={20} /></a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <button onClick={() => setOpenIdx(isOpen ? null : idx)} className="faq-item__btn" aria-expanded={isOpen}>
                  <span>{faq.q}</span>
                  <span className="faq-item__icon"><ChevronDown size={18} /></span>
                </button>
                {isOpen && <div className="faq-item__body">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
