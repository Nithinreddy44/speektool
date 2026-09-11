import React from 'react';
import { DELIVERABLES } from '../constants/programmeData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function DeliverablesSection({ onOpenApplication }) {
  return (
    <section id="deliverables" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Programme Deliverables</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            What You Receive
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            A structured mentorship package designed to support your speech transformation.
          </p>
        </div>

        {/* 6 Deliverables Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {DELIVERABLES.map((item, idx) => (
            <div key={idx} className="card" style={{ padding: '1.75rem', background: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ padding: '0.4rem', background: 'rgba(5, 150, 105, 0.1)', color: '#059669', borderRadius: '6px', flexShrink: 0 }}>
                  <CheckCircle2 size={20} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Deliverable {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.925rem', color: '#475569', lineHeight: '1.55', margin: 0 }}>
                {item.description}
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
