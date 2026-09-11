import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../constants/programmeData';
import { ArrowRight } from 'lucide-react';

export default function HowItWorksSection({ onOpenApplication }) {
  return (
    <section id="how-it-works" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Clear Process</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            How It Works
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            A simple 5-step process from application to live 1-on-1 coaching.
          </p>
        </div>

        {/* 5-Step Process Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {HOW_IT_WORKS_STEPS.map((s) => (
            <div key={s.step} className="card" style={{ padding: '1.75rem', background: '#FBFBF9', position: 'relative', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#C59B27' }}>
                {s.step}
              </div>

              <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A' }}>
                {s.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.55', margin: 0 }}>
                {s.description}
              </p>
            </div>
          ))}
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
