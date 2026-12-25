import React, { useState } from 'react';
import { Sliders, Sparkles, ArrowRight, Activity, RotateCcw } from 'lucide-react';

export default function SpeechDiagnosticWidget({ onOpenApplication }) {
  const [scores, setScores] = useState({
    fluency: 60,
    structure: 50,
    fillers: 40,
    retrieval: 55,
    confidence: 65
  });

  const handleSliderChange = (param, value) => {
    setScores(prev => ({ ...prev, [param]: parseInt(value, 10) }));
  };

  const calculateOverallScore = () => {
    const total = Object.values(scores).reduce((acc, curr) => acc + curr, 0);
    return Math.round(total / 5);
  };

  const overall = calculateOverallScore();

  const getDiagnosticFeedback = (score) => {
    if (score < 50) return { label: "Needs Mechanical Restructuring", color: "#EF4444", desc: "Significant speech friction from thought-to-word lag, high filler word frequency, and anxiety under pressure." };
    if (score < 70) return { label: "Moderate Speech Friction", color: "#F59E0B", desc: "Decent baseline vocabulary, but stutters or loses structure during spontaneous professional conversations." };
    return { label: "Advanced Refinement Potential", color: "#14B8A6", desc: "Strong foundational clarity, ready for high-impact executive presence and effortless public speaking." };
  };

  const feedback = getDiagnosticFeedback(overall);

  return (
    <section id="assessment-widget" style={{ padding: '5rem 0', background: 'rgba(10, 13, 20, 0.95)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge badge-amber" style={{ marginBottom: '0.85rem' }}>
            <Sparkles size={14} /> Interactive Diagnostic
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
            Self-Assess Your Speech Baseline
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto' }}>
            Adjust the 5 core communication sliders below to calculate your estimated Speech Diagnostic Score before your 1-on-1 session.
          </p>
        </div>

        <div className="glass-card" style={{ 
          maxWidth: '960px', 
          margin: '0 auto', 
          padding: '2.5rem 2rem', 
          borderRadius: '24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2.5rem',
          alignItems: 'center'
        }}>
          
          {/* Left Column: Sliders */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.925rem', fontWeight: '700' }}>
                <span style={{ color: 'var(--text-main)' }}>🗣️ Fluency & Pause Control</span>
                <span style={{ color: 'var(--accent-teal)' }}>{scores.fluency}/100</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={scores.fluency} 
                onChange={(e) => handleSliderChange('fluency', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-teal)', cursor: 'pointer' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.925rem', fontWeight: '700' }}>
                <span style={{ color: 'var(--text-main)' }}>🧠 Thought Structuring Under Pressure</span>
                <span style={{ color: 'var(--accent-teal)' }}>{scores.structure}/100</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={scores.structure} 
                onChange={(e) => handleSliderChange('structure', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-teal)', cursor: 'pointer' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.925rem', fontWeight: '700' }}>
                <span style={{ color: 'var(--text-main)' }}>🚫 Filler Word Reduction (Um, Ah, Like)</span>
                <span style={{ color: 'var(--accent-amber)' }}>{scores.fillers}/100</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={scores.fillers} 
                onChange={(e) => handleSliderChange('fillers', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-amber)', cursor: 'pointer' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.925rem', fontWeight: '700' }}>
                <span style={{ color: 'var(--text-main)' }}>⚡ Vocabulary Retrieval Speed</span>
                <span style={{ color: 'var(--accent-teal)' }}>{scores.retrieval}/100</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={scores.retrieval} 
                onChange={(e) => handleSliderChange('retrieval', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-teal)', cursor: 'pointer' }}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.925rem', fontWeight: '700' }}>
                <span style={{ color: 'var(--text-main)' }}>💪 Professional Speaking Confidence</span>
                <span style={{ color: 'var(--accent-amber)' }}>{scores.confidence}/100</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="100" 
                value={scores.confidence} 
                onChange={(e) => handleSliderChange('confidence', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-amber)', cursor: 'pointer' }}
              />
            </div>

          </div>

          {/* Right Column: Dynamic Score Display */}
          <div style={{ 
            background: 'rgba(10, 13, 20, 0.8)', 
            borderRadius: '20px', 
            padding: '2rem 1.5rem', 
            textAlign: 'center', 
            border: '1px solid var(--border-subtle)',
            boxShadow: 'inset 0 0 30px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem'
          }}>
            
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '700' }}>
              Calculated Diagnostic Score
            </div>

            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ 
                fontSize: '4rem', 
                fontWeight: '900', 
                lineHeight: 1, 
                color: feedback.color,
                textShadow: `0 0 25px ${feedback.color}66`
              }}>
                {overall}
              </div>
              <span style={{ fontSize: '1.2rem', color: 'var(--text-light)', fontWeight: '700', marginLeft: '4px' }}>/100</span>
            </div>

            <div style={{ 
              background: `${feedback.color}1E`, 
              color: feedback.color, 
              padding: '0.4rem 1.1rem', 
              borderRadius: '20px', 
              fontSize: '0.85rem', 
              fontWeight: '800',
              border: `1px solid ${feedback.color}44`
            }}>
              {feedback.label}
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5', margin: 0 }}>
              {feedback.desc}
            </p>

            <button 
              onClick={onOpenApplication}
              className="btn btn-amber"
              style={{ width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: '800', borderRadius: '12px', marginTop: '0.5rem' }}
            >
              Get Full 1-on-1 Diagnostic <ArrowRight size={18} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
