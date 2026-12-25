import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants/programmeData';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export default function FaqSection({ onOpenApplication }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section id="faq" style={{ padding: '6rem 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-teal">Clear Answers</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '780px', margin: '0 auto' }}>
            Direct, honest answers about session structure, pricing savings, expectations, and the application process.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div style={{ maxWidth: '860px', margin: '0 auto 3.5rem auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div 
                key={idx} 
                className="card" 
                style={{ 
                  padding: '1.15rem 1.5rem', 
                  cursor: 'pointer', 
                  borderColor: isOpen ? 'var(--accent-teal)' : 'var(--border-light)', 
                  background: isOpen ? 'var(--bg-sage)' : 'var(--bg-primary)' 
                }}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.025rem', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.4' }}>
                    {faq.q}
                  </h3>
                  <div style={{ color: 'var(--accent-teal)', flexShrink: 0 }}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
                {isOpen && (
                  <p style={{ marginTop: '0.85rem', fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: '1.65', borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem', margin: 0 }}>
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenApplication} className="btn btn-amber" style={{ padding: '1rem 2.2rem' }}>
            Apply for the Programme <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
