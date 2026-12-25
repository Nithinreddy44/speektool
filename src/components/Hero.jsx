import React, { useState } from 'react';
import { ArrowRight, Play, Sparkles, Sliders, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Hero({ onOpenApplication }) {
  const [activeMediaTab, setActiveMediaTab] = useState('video'); // 'video' | 'diagnostic'

  return (
    <section id="hero" style={{ padding: '5rem 0 4rem 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Ambient Glow Orbs */}
      <div style={{ 
        position: 'absolute', 
        top: '-10%', 
        left: '50%', 
        transform: 'translateX(-50%)', 
        width: '600px', 
        height: '400px', 
        background: 'radial-gradient(circle, rgba(20, 184, 166, 0.18) 0%, rgba(245, 158, 11, 0.08) 50%, transparent 80%)', 
        pointerEvents: 'none',
        zIndex: 0 
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Top Live Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <span className="badge badge-amber animated-float" style={{ 
              background: 'rgba(245, 158, 11, 0.12)', 
              color: 'var(--accent-amber)', 
              border: '1px solid var(--border-amber)',
              fontSize: '0.85rem',
              padding: '0.45rem 1.2rem',
              borderRadius: '30px'
            }}>
              <span className="animated-pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-amber)', display: 'inline-block', marginRight: '6px' }} />
              SPEAKSKOOL COMMUNICATION MECHANICS
            </span>
          </div>

          {/* Main Hero Headline */}
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.2rem)', fontWeight: '900', marginBottom: '1rem', lineHeight: '1.12', letterSpacing: '-0.025em' }}>
            Master Spoken English with <span className="text-gradient-amber">Mechanical Precision</span>
          </h1>

          {/* Subheadline */}
          <p style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)', color: 'var(--text-muted)', maxWidth: '740px', margin: '0 auto 2.5rem auto', lineHeight: '1.65' }}>
            A personalized <strong style={{ color: 'var(--text-main)' }}>2-month 1-on-1 coaching system</strong> designed to eliminate stuttering, filler frequency, and speech anxiety in real-world professional situations.
          </p>

          {/* Media Hub Frame with Interactive Tabs */}
          <div className="glass-card" style={{ 
            position: 'relative', 
            maxWidth: '820px', 
            margin: '0 auto 3rem auto', 
            borderRadius: '24px', 
            overflow: 'hidden', 
            border: '1px solid var(--border-teal)', 
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8)' 
          }}>
            
            {/* Interactive Media Tab Controls */}
            <div style={{ 
              display: 'flex', 
              background: 'rgba(10, 13, 20, 0.9)', 
              borderBottom: '1px solid var(--border-light)', 
              padding: '0.5rem',
              gap: '0.5rem',
              justifyContent: 'center'
            }}>
              <button 
                onClick={() => setActiveMediaTab('video')}
                style={{ 
                  flex: 1, 
                  padding: '0.65rem 1rem', 
                  borderRadius: '12px', 
                  border: 'none', 
                  background: activeMediaTab === 'video' ? 'var(--accent-amber)' : 'transparent', 
                  color: activeMediaTab === 'video' ? '#000' : 'var(--text-muted)', 
                  fontWeight: '800', 
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <Play size={16} /> 2-Min System Video Overview
              </button>

              <button 
                onClick={() => setActiveMediaTab('diagnostic')}
                style={{ 
                  flex: 1, 
                  padding: '0.65rem 1rem', 
                  borderRadius: '12px', 
                  border: 'none', 
                  background: activeMediaTab === 'diagnostic' ? 'var(--accent-teal)' : 'transparent', 
                  color: activeMediaTab === 'diagnostic' ? '#000' : 'var(--text-muted)', 
                  fontWeight: '800', 
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <Sliders size={16} /> 8-Parameter Diagnostic Preview
              </button>
            </div>

            {/* Media Content Display */}
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#090D16' }}>
              
              {/* Photo Frame Badge */}
              <div style={{ 
                position: 'absolute', 
                top: '14px', 
                right: '14px', 
                zIndex: 10, 
                background: 'rgba(10, 13, 20, 0.85)', 
                color: '#F59E0B', 
                padding: '0.35rem 0.85rem', 
                borderRadius: '20px', 
                fontSize: '0.75rem', 
                fontWeight: '800', 
                backdropFilter: 'blur(8px)', 
                border: '1px solid rgba(245, 158, 11, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}>
                📷 <span>[Upload Custom Media Here]</span>
              </div>

              {activeMediaTab === 'video' ? (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                  <img 
                    src="/course_preview.jpg" 
                    alt="Course Video Preview" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
                  />
                  <div style={{ 
                    position: 'absolute', 
                    inset: 0, 
                    background: 'radial-gradient(circle, rgba(20, 184, 166, 0.2) 0%, rgba(10, 13, 20, 0.8) 100%)', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '1rem'
                  }}>
                    <button 
                      onClick={onOpenApplication}
                      aria-label="Play coaching intro video"
                      style={{ 
                        width: '72px', 
                        height: '72px', 
                        borderRadius: '50%', 
                        background: 'var(--accent-amber)', 
                        color: '#000', 
                        border: 'none', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        cursor: 'pointer',
                        boxShadow: 'var(--shadow-amber)',
                        transition: 'transform 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                      <Play size={32} style={{ marginLeft: '4px' }} />
                    </button>
                    <span style={{ color: '#FFF', fontSize: '1rem', fontWeight: '700', letterSpacing: '0.02em', textShadow: '0 2px 4px rgba(0,0,0,0.9)' }}>
                      Watch 1-on-1 Coaching Demo
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{ padding: '2rem', textAlign: 'center', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                  <Sliders size={48} style={{ color: 'var(--accent-teal)' }} />
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)' }}>
                    Comprehensive 8-Parameter Diagnostic Assessment
                  </h3>
                  <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    We evaluate your baseline speech across Fluency, Filler Word Frequency, Thought Structuring, Vocabulary Retrieval, Pace, Tone, and Confidence.
                  </p>
                  <button 
                    onClick={() => {
                      const el = document.getElementById('assessment-widget');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }} 
                    className="btn btn-teal"
                    style={{ padding: '0.75rem 1.6rem', fontSize: '0.9rem', fontWeight: '700' }}
                  >
                    Try Self-Assessment Below
                  </button>
                </div>
              )}

            </div>
          </div>

          {/* Primary CTA & Feature Pills */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
            <button 
              onClick={onOpenApplication} 
              className="btn btn-amber" 
              style={{ 
                padding: '1.25rem 3rem', 
                fontSize: '1.2rem', 
                fontWeight: '900', 
                borderRadius: '16px',
                width: '100%',
                maxWidth: '420px',
                boxShadow: 'var(--shadow-amber)'
              }}
            >
              Start Speaking Confidently <ArrowRight size={22} />
            </button>

            {/* Quick Trust Highlights Grid */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center', marginTop: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--accent-teal)' }} /> 100% Individual 1-on-1 Focus
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <CheckCircle2 size={16} style={{ color: 'var(--accent-amber)' }} /> Personal Transformation Review
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <ShieldCheck size={16} style={{ color: 'var(--accent-teal)' }} /> Zero Risk Qualification Review
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


