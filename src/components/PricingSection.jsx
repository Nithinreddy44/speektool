import React from 'react';
import { Check, ArrowRight, Star } from 'lucide-react';
import { PROGRAMME_DETAILS } from '../constants/programmeData';

export default function PricingSection({ onOpenApplication }) {
  return (
    <section id="investment" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Programme Price</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            Clear & Transparent Pricing
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            Complete 2-month 1-on-1 communication coaching programme.
          </p>
        </div>

        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          
          <div className="card" style={{ padding: '3rem 2.5rem', border: '2px solid #1E293B', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', position: 'relative', background: '#FFFFFF' }}>
            
            {/* Top Badge Pill */}
            <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', width: 'max-content' }}>
              <span className="badge badge-navy" style={{ background: '#1E293B', color: '#FAF9F6', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                <Star size={14} className="text-gold" fill="#C59B27" /> 2-Month 1-on-1 Programme
              </span>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '2.5rem', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
                Usual Price: <s style={{ color: '#94A3B8', textDecoration: 'line-through' }}>₹16,000</s> (Usually ₹8,000/month)
              </span>
              
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', margin: '0.5rem 0' }}>
                <span style={{ fontSize: '3.2rem', fontWeight: '800', color: '#0F172A', lineHeight: '1' }}>
                  ₹10,000
                </span>
                <span style={{ fontSize: '1.1rem', color: '#059669', fontWeight: '700' }}>
                  (₹5,000 per month × 2 months)
                </span>
              </div>

              <div style={{ fontSize: '1rem', color: '#1E293B', fontWeight: '600', marginTop: '0.5rem' }}>
                Pay ₹5,000 each month.
              </div>
              
              <p style={{ fontSize: '0.925rem', color: '#64748B', marginTop: '0.35rem' }}>
                Complete 2-month 1-on-1 communication coaching programme. Total current investment: ₹10,000.
              </p>
            </div>

            {/* Included Features List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem', flexShrink: 0 }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block', fontWeight: '700' }}>16+ LIVE 1-ON-1 SESSIONS</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.4', display: 'block' }}>2 live sessions every week — Saturday and Sunday. Monday sessions may be added optionally based on availability and requirement.</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem', flexShrink: 0 }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block', fontWeight: '700' }}>Initial 8-Parameter Assessment</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.4', display: 'block' }}>Baseline evaluation across all 8 parameters before coaching starts.</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem', flexShrink: 0 }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block', fontWeight: '700' }}>Personalised Assessment Report</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.4', display: 'block' }}>Written report showing your baseline score, strengths and growth areas.</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem', flexShrink: 0 }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block', fontWeight: '700' }}>Weekly Personalised Workbooks</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.4', display: 'block' }}>Custom weekly practice workbooks adapted to your actual progress.</span>
                </div>
              </div>

            </div>

            {/* Note on Application Process */}
            <div style={{ background: '#F8FAFC', padding: '1.25rem 1.5rem', borderRadius: '8px', border: '1px solid #CBD5E1', marginBottom: '2rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: '1.6' }}>
                💡 <strong>Application & Review Policy:</strong> Payment is not accepted directly on the website. Final programme eligibility and schedule availability are discussed during your 1-on-1 consultation call.
              </p>
            </div>

            {/* CTA Button */}
            <button onClick={onOpenApplication} className="btn btn-primary" style={{ width: '100%', padding: '1.1rem', fontSize: '1.1rem' }}>
              Apply for the Programme <ArrowRight size={20} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
