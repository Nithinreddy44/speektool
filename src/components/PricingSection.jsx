import React from 'react';
import { Check, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { PROGRAMME_DETAILS } from '../constants/programmeData';

export default function PricingSection({ onOpenApplication }) {
  return (
    <section id="investment" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Programme Investment</span>
          <h2>Clear & Transparent Investment</h2>
          <p>
            One straightforward investment for 2 full months of dedicated 1-on-1 coaching, initial diagnostic assessment, and dynamic weekly workbooks.
          </p>
        </div>

        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          
          <div className="card" style={{ padding: '3rem 2.5rem', border: '2px solid #1E293B', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', position: 'relative', background: '#FFFFFF' }}>
            
            {/* Top Badge Pill */}
            <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)' }}>
              <span className="badge badge-navy" style={{ background: '#1E293B', color: '#FAF9F6', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
                <Star size={14} className="text-gold" fill="#C59B27" /> 2-Month 1-on-1 Programme
              </span>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '2.5rem', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Standard Programme Investment</span>
              <div style={{ fontSize: '3.2rem', fontWeight: '800', color: '#0F172A', fontFamily: 'var(--font-serif)', lineHeight: '1', margin: '0.5rem 0' }}>
                ₹8,000
              </div>
              <span style={{ fontSize: '0.95rem', color: '#475569', fontWeight: '500' }}>
                Total investment for the complete 8-Week (2 Months) mentorship
              </span>
            </div>

            {/* Included Features List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem' }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block' }}>16+ Live 1-on-1 Sessions</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Saturday & Sunday mandatory live coaching + optional Monday sessions</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem' }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block' }}>Initial 8-Parameter Assessment</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Baseline diagnostic evaluation report before coaching begins</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem' }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block' }}>Personalised Assessment Report</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Detailed written breakdown of level, strengths, and bottlenecks</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div style={{ background: '#05966915', color: '#059669', padding: '0.25rem', borderRadius: '50%', marginTop: '0.1rem' }}>
                  <Check size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block' }}>Progress-Based Weekly Workbooks</strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Custom weekly assignment workbooks adapted to your actual growth</span>
                </div>
              </div>

            </div>

            {/* Note on Eligibility & Investment Discussion */}
            <div style={{ background: '#F8FAFC', padding: '1.25rem 1.5rem', borderRadius: '8px', border: '1px solid #CBD5E1', marginBottom: '2rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: '1.6' }}>
                💡 <strong>Application & Review Policy:</strong> Payment is not accepted directly on the website. Final programme eligibility, schedule availability, and investment options are discussed individually after your application is reviewed and approved.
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
