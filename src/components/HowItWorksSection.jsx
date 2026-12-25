import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../constants/programmeData';
import { ArrowRight } from 'lucide-react';

export default function HowItWorksSection({ onOpenApplication }) {
  return (
    <section id="how-it-works" style={{ padding: '6rem 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-teal">Clear 8-Step Process</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            How The Coaching Process Works
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '780px', margin: '0 auto' }}>
            A structured timeline built for active speech development and measurable progress tracking.
          </p>
        </div>

        {/* 8-Step Timeline Process Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {HOW_IT_WORKS_STEPS.map((s) => (
            <div key={s.step} className="card" style={{ padding: '1.75rem', background: 'var(--bg-primary)', position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.75rem', borderLeft: '4px solid var(--accent-amber)' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--accent-amber)' }}>
                {s.step}
              </div>

              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)' }}>
                {s.title}
              </h3>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55', margin: 0 }}>
                {s.description}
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
