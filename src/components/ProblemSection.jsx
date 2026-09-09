import React from 'react';
import { ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { COMMON_PROBLEMS } from '../constants/programmeData';

export default function ProblemSection({ onOpenApplication }) {
  return (
    <section id="problem" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">The Common Challenge</span>
          <h2>Do You Understand English, But Struggle to Speak Confidently?</h2>
          <p>
            You read English easily, listen to podcasts, and understand workplace discussions. Yet, when it's your turn to speak in meetings or interviews, friction gets in the way. This is far more common than you think.
          </p>
        </div>

        {/* 6 Problem Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {COMMON_PROBLEMS.map((prob, idx) => (
            <div key={prob.id} className="card" style={{ padding: '1.75rem', borderLeft: '4px solid #1E293B', background: '#FBFBF9' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(30, 41, 59, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1E293B', fontWeight: '700', fontSize: '0.8rem' }}>
                  0{idx + 1}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A' }}>
                  {prob.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.925rem', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                {prob.description}
              </p>
            </div>
          ))}
        </div>

        {/* Empathy Callout Box */}
        <div style={{ background: '#F8FAFC', padding: '2rem 2.5rem', borderRadius: '12px', border: '1px solid #CBD5E1', maxWidth: '840px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
          <h4 style={{ fontSize: '1.15rem', color: '#0F172A', fontWeight: '700', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
            The Issue Isn't Intelligence—It's Real-Time Execution Practice
          </h4>
          <p style={{ fontSize: '0.975rem', color: '#475569', lineHeight: '1.6', margin: 0 }}>
            Generic grammar classes and recorded apps treat English as a passive subject. Real-time spoken fluency requires targeted 1-on-1 practice, immediate feedback, and progressive exercises that bridge the gap between passive understanding and active expression.
          </p>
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
