import React from 'react';
import { CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';

export default function SuccessView({ onBackToHome }) {
  const handleReturnToInstagram = () => {
    window.location.href = 'https://instagram.com';
  };

  return (
    <div style={{ padding: '6rem 0', minHeight: '80vh', background: '#FBFBF9', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '640px' }}>
        
        <div className="card" style={{ borderTop: '6px solid #1E293B', padding: '3.5rem 2.5rem', textAlign: 'center', background: '#FFFFFF', boxShadow: 'var(--shadow-lg)' }}>
          
          <div style={{ width: 64, height: 64, background: 'rgba(30, 41, 59, 0.08)', color: '#1E293B', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <CheckCircle2 size={36} />
          </div>

          <span className="badge badge-navy" style={{ marginBottom: '1rem', fontSize: '0.8rem' }}>
            Submission Confirmed
          </span>

          <h1 style={{ fontSize: '2.2rem', color: '#0F172A', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>
            Application received.
          </h1>

          <p style={{ fontSize: '1.05rem', color: '#475569', margin: '0 auto 2.5rem auto', lineHeight: '1.7' }}>
            Thank you for applying for the 1-on-1 English Communication Coaching Programme. Your responses have been recorded and will be reviewed against our current cohort availability. If your profile matches our 1-on-1 coaching criteria, you will be contacted for the next step.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={handleReturnToInstagram}
              className="btn btn-primary" 
              style={{ width: '100%', maxWidth: '320px', padding: '1rem', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}
            >
              <ExternalLink size={18} /> Return to Instagram
            </button>

            <button 
              onClick={onBackToHome} 
              className="btn btn-outline btn-sm"
              style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}
            >
              Back to Website
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
