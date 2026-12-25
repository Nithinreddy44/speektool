import React from 'react';
import { ArrowRight, CheckCircle2, Award, Zap, Sparkles } from 'lucide-react';

export default function CredibilitySection({ onOpenApplication }) {
  const timelineSteps = [
    { day: "Day 1", title: "Speech Diagnostic & Baseline Assessment", desc: "Identify exact stutter triggers, filler word frequencies, and vocabulary retrieval delays." },
    { day: "Day 20", title: "Mechanical Pausing & Structure Protocol", desc: "Master 3-step thought structure to speak without filler words or lost thoughts." },
    { day: "Day 40", title: "Live Under-Pressure Coaching", desc: "Simulated executive Q&A, interviews, and public speaking challenges with live correction." },
    { day: "Day 60", title: "Magnetic Speaking Fluency & Certification", desc: "Final 8-parameter re-evaluation demonstrating measurable speech confidence." }
  ];

  return (
    <section id="experience" style={{ padding: '5rem 0', background: 'rgba(10, 13, 20, 0.9)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-amber" style={{ marginBottom: '0.85rem' }}>
            <Sparkles size={14} /> Proven Transformation
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
            Why SpeakSkool Works
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '680px', margin: '0 auto' }}>
            Engineered from real ground-zero experience — turning speech hesitation into effortless magnetic authority.
          </p>
        </div>

        {/* 60-Day Transformation Timeline */}
        <div style={{ maxWidth: '960px', margin: '0 auto 4rem auto' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--accent-teal)', textAlign: 'center', marginBottom: '2rem' }}>
            Your 60-Day Speech Transformation Timeline
          </h3>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', 
            gap: '1.25rem' 
          }}>
            {timelineSteps.map((step, idx) => (
              <div key={idx} className="glass-card" style={{ 
                padding: '1.75rem 1.25rem', 
                borderRadius: '20px', 
                position: 'relative',
                borderTop: '3px solid var(--accent-amber)'
              }}>
                <span style={{ 
                  background: 'var(--accent-amber-light)', 
                  color: 'var(--accent-amber)', 
                  padding: '0.25rem 0.75rem', 
                  borderRadius: '12px', 
                  fontSize: '0.75rem', 
                  fontWeight: '800',
                  display: 'inline-block',
                  marginBottom: '0.75rem'
                }}>
                  {step.day}
                </span>
                <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: '1.35' }}>
                  {step.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Coach Bio Card with Photo Placeholder Frame */}
        <div className="glass-card" style={{ 
          maxWidth: '960px', 
          margin: '0 auto 3.5rem auto', 
          borderRadius: '24px', 
          padding: '2.5rem', 
          border: '1px solid var(--border-teal)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          {/* Photo Frame Placeholder */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '320px', margin: '0 auto' }}>
            <div style={{ 
              position: 'absolute', 
              top: '12px', 
              left: '12px', 
              zIndex: 10, 
              background: 'rgba(0,0,0,0.85)', 
              color: '#F59E0B', 
              padding: '0.35rem 0.85rem', 
              borderRadius: '20px', 
              fontSize: '0.75rem', 
              fontWeight: '800', 
              backdropFilter: 'blur(8px)', 
              border: '1px solid rgba(245,158,11,0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}>
              📷 <span>[Upload Coach Photo Here]</span>
            </div>

            <div style={{ 
              borderRadius: '20px', 
              overflow: 'hidden', 
              border: '2px solid var(--accent-amber)', 
              aspectRatio: '1/1',
              boxShadow: 'var(--shadow-amber)'
            }}>
              <img 
                src="/coach_placeholder.jpg" 
                alt="Coach Portrait" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Coach Bio */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--accent-teal)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Meet Your Lead Coach
            </span>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '900', color: 'var(--text-main)' }}>
              Jaswanth Kumar G
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.65', margin: 0 }}>
              "I built my speaking ability from absolute ground zero. I used to stutter, panic during presentations, and struggle with filler words."
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.65', margin: 0 }}>
              By engineering a mechanical, 8-parameter communication system, I transformed my speech into effortless confidence. Now I personally coach professionals, students, and creators to do the exact same.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-teal)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={16} /> 100% 1-on-1 Personal Review
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-amber)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={16} /> Certified Speech Mechanics System
              </span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={onOpenApplication} 
            className="btn btn-amber" 
            style={{ padding: '1.2rem 2.8rem', fontSize: '1.1rem', fontWeight: '800', borderRadius: '12px' }}
          >
            Transform How You Communicate Today <ArrowRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
}


