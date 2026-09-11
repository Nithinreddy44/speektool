import React from 'react';
import { ArrowRight } from 'lucide-react';
import { COMMON_PROBLEMS } from '../constants/programmeData';

export default function ProblemSection({ onOpenApplication }) {
  return (
    <section id="problem" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">The Common Challenge</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            YOU KNOW ENGLISH. BUT DO YOU FEEL CONFIDENT SPEAKING IT?
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            You may understand English when someone speaks to you. You may even read and write it well. But when it's your turn to speak, you hesitate, search for words, translate in your head, or lose confidence.
          </p>
        </div>

        {/* 6 Problem Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {COMMON_PROBLEMS.map((prob) => (
            <div key={prob.id} className="card" style={{ padding: '1.75rem', borderLeft: '4px solid #1E293B', background: '#FBFBF9' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(30, 41, 59, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1E293B', fontWeight: '800', fontSize: '0.85rem' }}>
                  {prob.code}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                  {prob.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: '1.6', margin: 0 }}>
                "{prob.description}"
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
