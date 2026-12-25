import React from 'react';
import { CheckCircle2, ExternalLink, ArrowLeft } from 'lucide-react';
import { PROGRAMME_DETAILS } from '../constants/programmeData';

export default function SuccessView({ onBackToHome }) {
  const handleReturnToInstagram = () => {
    window.location.href = PROGRAMME_DETAILS.instagramUrl;
  };

  return (
    <div style={{ padding: '6rem 0', minHeight: '80vh', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '680px' }}>
        
        <div className="card" style={{ borderTop: '6px solid var(--accent-teal)', padding: '3.5rem 2.5rem', textAlign: 'center', background: 'var(--bg-surface)', boxShadow: 'var(--shadow-lg)' }}>
          
          <div style={{ width: 64, height: 64, background: 'rgba(15, 76, 92, 0.1)', color: 'var(--accent-teal)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <CheckCircle2 size={36} />
          </div>

          <span className="badge badge-teal" style={{ marginBottom: '1rem', fontSize: '0.8rem' }}>
            SUBMISSION CONFIRMED
          </span>

          <h1 style={{ fontSize: '2.2rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
            Application received.
          </h1>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', margin: '0 auto 1.5rem auto', lineHeight: '1.7' }}>
            Jaswanth will personally review your application and contact you for a brief conversation about your communication goals, current challenges and what you are looking to improve.
          </p>

          <p style={{ fontSize: '0.95rem', color: 'var(--accent-teal)', fontWeight: '600', margin: '0 auto 2.5rem auto', lineHeight: '1.6', background: 'var(--bg-sage)', padding: '0.85rem 1.25rem', borderRadius: '8px' }}>
            This conversation helps determine whether the 1-on-1 programme is the right fit for you.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={handleReturnToInstagram}
              className="btn btn-amber" 
              style={{ width: '100%', maxWidth: '360px', padding: '1rem', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}
            >
              <ExternalLink size={18} /> Return to Instagram →
            </button>

            <button 
              onClick={onBackToHome} 
              className="btn btn-outline btn-sm"
              style={{ padding: '0.6rem 1.25rem', fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <ArrowLeft size={16} /> Back to Website
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
