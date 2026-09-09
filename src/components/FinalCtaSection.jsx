import React from 'react';
import { ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';

export default function FinalCtaSection({ onOpenApplication }) {
  return (
    <section style={{ padding: '6rem 0', background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', color: '#FFFFFF' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <span className="badge" style={{ background: 'rgba(197, 155, 39, 0.2)', color: '#FCD34D', borderColor: '#C59B27' }}>
            <UserCheck size={14} /> Personalised 1-on-1 Coaching
          </span>
        </div>

        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#FFFFFF', fontWeight: '700', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>
          Ready to work on your communication?
        </h2>

        <p style={{ fontSize: '1.15rem', color: '#CBD5E1', lineHeight: '1.6', marginBottom: '2.5rem' }}>
          Take the first step toward articulate, high-confidence professional communication. Complete your short application to begin the review and diagnostic assessment process.
        </p>

        <div>
          <button onClick={onOpenApplication} className="btn btn-gold" style={{ padding: '1.1rem 2.5rem', fontSize: '1.1rem' }}>
            Apply for the Programme <ArrowRight size={20} />
          </button>
        </div>

        <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: '1.5rem' }}>
          Strictly 1-on-1 • 8-Parameter Diagnostic Assessment • Progress-Adapted Workbooks
        </p>

      </div>
    </section>
  );
}
