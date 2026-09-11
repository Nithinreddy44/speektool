import React from 'react';
import { TARGET_AUDIENCE } from '../constants/programmeData';
import { ArrowRight, Check } from 'lucide-react';

export default function TargetAudienceSection({ onOpenApplication }) {
  return (
    <section id="who-it-is-for" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Target Audience</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            Who This Programme Is Built For
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            Specifically designed for Indian students and working professionals who understand English but want to speak it with confidence.
          </p>
        </div>

        {/* Audience Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {TARGET_AUDIENCE.map((aud, idx) => (
            <div key={idx} className="card" style={{ padding: '1.75rem', background: '#FBFBF9', borderLeft: '4px solid #1E293B' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <div style={{ padding: '0.35rem', background: 'rgba(30, 41, 59, 0.08)', color: '#1E293B', borderRadius: '50%', flexShrink: 0 }}>
                  <Check size={16} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A' }}>
                  {aud.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.925rem', color: '#475569', lineHeight: '1.55', margin: 0 }}>
                {aud.description}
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
