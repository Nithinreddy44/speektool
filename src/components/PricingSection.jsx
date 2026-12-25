import React, { useState } from 'react';
import { Check, ArrowRight, Tag, ShieldCheck, Zap } from 'lucide-react';

export default function PricingSection({ onOpenApplication }) {
  const [billingPlan, setBillingPlan] = useState('one-time'); // 'one-time' | 'installment'

  return (
    <section id="investment" style={{ padding: '5.5rem 0', background: 'rgba(18, 24, 38, 0.7)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge badge-teal" style={{ marginBottom: '0.85rem' }}>
            Transparent Investment
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
            Simple & Accessible Pricing
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto' }}>
            Choose your preferred billing schedule for the full 2-Month 1-on-1 Coaching System.
          </p>

          {/* Interactive Billing Schedule Switcher */}
          <div style={{ 
            display: 'inline-flex', 
            background: 'rgba(10, 13, 20, 0.9)', 
            padding: '0.35rem', 
            borderRadius: '16px', 
            border: '1px solid var(--border-light)',
            margin: '2rem 0 1rem 0'
          }}>
            <button 
              onClick={() => setBillingPlan('one-time')}
              style={{ 
                padding: '0.6rem 1.4rem', 
                borderRadius: '12px', 
                border: 'none', 
                background: billingPlan === 'one-time' ? 'var(--accent-amber)' : 'transparent', 
                color: billingPlan === 'one-time' ? '#000' : 'var(--text-muted)', 
                fontWeight: '800', 
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.2s ease'
              }}
            >
              Full Upfront Offer (Save ₹6,000)
            </button>
            
            <button 
              onClick={() => setBillingPlan('installment')}
              style={{ 
                padding: '0.6rem 1.4rem', 
                borderRadius: '12px', 
                border: 'none', 
                background: billingPlan === 'installment' ? 'var(--accent-teal)' : 'transparent', 
                color: billingPlan === 'installment' ? '#000' : 'var(--text-muted)', 
                fontWeight: '800', 
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'all 0.2s ease'
              }}
            >
              2 Monthly Installments
            </button>
          </div>
        </div>

        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          
          <div className="glass-card" style={{ 
            padding: '3.5rem 2.5rem', 
            borderRadius: '24px', 
            position: 'relative', 
            borderColor: 'var(--border-amber)',
            boxShadow: 'var(--shadow-amber)' 
          }}>
            
            {/* Top Urgency Slot Counter Badge */}
            <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', width: 'max-content' }}>
              <span className="badge badge-amber" style={{ 
                padding: '0.5rem 1.4rem', 
                fontSize: '0.85rem', 
                fontWeight: '800',
                background: 'var(--accent-amber)',
                color: '#000',
                boxShadow: 'var(--shadow-amber)'
              }}>
                <Zap size={14} /> ONLY 4 1-ON-1 SLOTS REMAINING THIS MONTH
              </span>
            </div>

            {/* Dynamic Price Display */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem', marginTop: '0.75rem' }}>
              
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '0.4rem' }}>
                Standard Value: <s style={{ textDecoration: 'line-through' }}>₹16,000</s>
              </div>
              
              {billingPlan === 'one-time' ? (
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
                    <span style={{ fontSize: 'clamp(3.5rem, 6vw, 4.5rem)', fontWeight: '900', color: 'var(--text-main)', lineHeight: '1' }}>
                      ₹10,000
                    </span>
                    <span style={{ fontSize: '1.1rem', color: 'var(--accent-amber)', fontWeight: '800' }}>
                      TOTAL FOR 2 MONTHS
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '0.75rem' }}>
                    <span style={{ background: 'var(--accent-amber-light)', color: 'var(--accent-amber)', padding: '0.35rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '800', border: '1px solid var(--border-amber)' }}>
                      SAVE ₹6,000 IMMEDIATELY
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
                    <span style={{ fontSize: 'clamp(3.5rem, 6vw, 4.5rem)', fontWeight: '900', color: 'var(--text-main)', lineHeight: '1' }}>
                      ₹5,000
                    </span>
                    <span style={{ fontSize: '1.1rem', color: 'var(--accent-teal)', fontWeight: '800' }}>
                      / MONTH (2 MONTHS)
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '0.75rem' }}>
                    <span style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--accent-teal)', padding: '0.35rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '800', border: '1px solid var(--border-teal)' }}>
                      NO INTEREST INSTALLMENT PLAN
                    </span>
                  </div>
                </div>
              )}

            </div>

            {/* Everything Included List */}
            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '2rem', marginBottom: '2.5rem' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem', textAlign: 'center' }}>
                Everything Included in Your 2-Month Coaching Experience:
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                {[
                  { title: "16+ LIVE 1-on-1 Coaching Sessions", desc: "100% individual focus with live speech correction every week." },
                  { title: "Initial 8-Parameter Assessment", desc: "Full baseline evaluation across all 8 official parameters." },
                  { title: "Personalised Diagnostic Report", desc: "Written diagnostic detailing key friction points and growth plan." },
                  { title: "Weekly Custom Workbooks", desc: "Targeted practice materials built from your session progress." },
                  { title: "Targeted Filler & Stutter Logs", desc: "Tracking recurring errors and vocabulary retrieval speed." },
                  { title: "Periodic Report Cards", desc: "Evaluations every 2–3 weeks showing measurable growth." },
                  { title: "Final Reassessment", desc: "Direct progress comparison against baseline diagnostic." },
                  { title: "Official Certification", desc: "Completion certificate awarded after finishing the programme." }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--accent-teal)', padding: '0.2rem', borderRadius: '50%', marginTop: '0.15rem', flexShrink: 0 }}>
                      <Check size={16} />
                    </div>
                    <div>
                      <strong style={{ fontSize: '0.925rem', color: 'var(--text-main)', display: 'block', fontWeight: '700' }}>{item.title}</strong>
                      <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', lineHeight: '1.4', display: 'block' }}>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application CTA Button */}
            <button 
              onClick={onOpenApplication} 
              className="btn btn-amber" 
              style={{ width: '100%', padding: '1.25rem', fontSize: '1.15rem', fontWeight: '900', borderRadius: '14px', boxShadow: 'var(--shadow-amber)' }}
            >
              Apply for 1-on-1 Qualification <ArrowRight size={20} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

