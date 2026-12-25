import React from 'react';
import { REALISTIC_EXPECTATIONS } from '../constants/programmeData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function RealisticExpectationsSection({ onOpenApplication }) {
  return (
    <section id="expectations" style={{ padding: '6rem 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-teal">Transparent Outcomes</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            What Can You Realistically Expect After 2 Months?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '820px', margin: '0 auto' }}>
            If you consistently attend live sessions, practise outside sessions, and actively apply corrections, you should expect measurable improvement in how you organise, express, and deliver your thoughts in English.
          </p>
        </div>

        {/* 12 Expectations Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {REALISTIC_EXPECTATIONS.map((item) => (
            <div key={item.num} className="card" style={{ padding: '1.6rem', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--accent-teal)', background: 'rgba(15, 76, 92, 0.1)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                  {item.num}
                </span>
                <CheckCircle2 size={18} color="var(--accent-amber)" />
              </div>

              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55', margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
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
