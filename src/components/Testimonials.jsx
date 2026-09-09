import React, { useState } from 'react';
import { Star, Quote, ArrowUpRight, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { TESTIMONIALS, FAQ_ITEMS } from '../constants/programmeData';

export default function Testimonials({ onOpenApplication }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section id="faq" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        {/* Testimonials Header */}
        <div className="section-header">
          <span className="badge badge-navy">Student Outcomes</span>
          <h2>Proven Transformations Across India</h2>
          <p>
            Real results from students and professionals who conquered speech anxiety and unlocked career growth.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#C59B27', marginBottom: '1rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#C59B27" />
                  ))}
                </div>
                <p style={{ fontSize: '0.95rem', color: '#334155', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                  "{t.quote}"
                </p>
              </div>

              <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img src={t.avatar} alt={t.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A' }}>{t.name}</h4>
                  <p style={{ fontSize: '0.8rem', color: '#64748B' }}>{t.role}</p>
                  <span className="badge badge-emerald" style={{ fontSize: '0.7rem', marginTop: '0.25rem', padding: '0.15rem 0.5rem' }}>
                    {t.outcome}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <span className="badge badge-navy">Clear Answers</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="card" 
                  style={{ padding: '1.25rem 1.5rem', cursor: 'pointer', borderColor: isOpen ? '#1E293B' : '#E2E8F0' }}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '600', color: '#0F172A' }}>
                      {faq.q}
                    </h3>
                    <div style={{ color: '#64748B' }}>
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </div>
                  {isOpen && (
                    <p style={{ marginTop: '0.85rem', fontSize: '0.95rem', color: '#475569', lineHeight: '1.6', borderTop: '1px solid #F1F5F9', paddingTop: '0.85rem' }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
