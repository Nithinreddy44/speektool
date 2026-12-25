import React from 'react';
import { ArrowRight, UserCheck, Compass } from 'lucide-react';

export default function FinalCtaSection({ onOpenApplication }) {
  const handleSeeHowItWorks = (e) => {
    e.preventDefault();
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section style={{ padding: '6rem 0', background: 'var(--accent-teal)', color: '#FFFFFF' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '820px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <span className="badge" style={{ background: 'rgba(255, 255, 255, 0.15)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}>
            <UserCheck size={14} /> Personalised 1-on-1 Coaching
          </span>
        </div>

        <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', color: '#FFFFFF', fontWeight: '800', marginBottom: '1.25rem', lineHeight: '1.2' }}>
          Your communication can improve. <br />But it needs a system.
        </h2>

        <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.88)', lineHeight: '1.65', marginBottom: '2.5rem', fontWeight: '400', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
          Get personalised coaching, structured practice, targeted feedback and measurable progress over 8 weeks.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <button onClick={onOpenApplication} className="btn btn-amber" style={{ padding: '1.1rem 2.5rem', fontSize: '1.1rem' }}>
            Apply for the Programme <ArrowRight size={20} />
          </button>

          <a href="#how-it-works" onClick={handleSeeHowItWorks} className="btn btn-outline" style={{ padding: '1.1rem 2.2rem', fontSize: '1.1rem', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.4)' }}>
            See How It Works <Compass size={20} />
          </a>
        </div>

        <p style={{ fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '1.5rem' }}>
          Strictly 1-on-1 • 8-Parameter Diagnostic Assessment • Progress-Adapted Workbooks
        </p>

      </div>
    </section>
  );
}
