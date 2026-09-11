import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants/programmeData';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export default function FaqSection({ onOpenApplication }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section id="faq" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Clear Answers</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            Everything you need to know about the 1-on-1 programme, pricing, sessions, and application process.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx} 
                className="card" 
                style={{ padding: '1.25rem 1.5rem', cursor: 'pointer', borderColor: isOpen ? '#1E293B' : '#E2E8F0', background: '#FFFFFF' }}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A' }}>
                    {faq.q}
                  </h3>
                  <div style={{ color: '#64748B', flexShrink: 0 }}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
                {isOpen && (
                  <p style={{ marginTop: '0.85rem', fontSize: '0.95rem', color: '#475569', lineHeight: '1.6', borderTop: '1px solid #F1F5F9', paddingTop: '0.85rem', margin: 0 }}>
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenApplication} className="btn btn-primary" style={{ padding: '1rem 2.2rem' }}>
            Apply for the Programme <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
