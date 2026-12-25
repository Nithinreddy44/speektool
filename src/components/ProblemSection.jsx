import React from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { COMMON_PROBLEMS } from '../constants/programmeData';

export default function ProblemSection({ onOpenApplication }) {
  return (
    <section id="problem" style={{ padding: '6rem 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-teal">The Core Challenge</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            YOU KNOW ENGLISH. BUT DO YOU SPEAK IT WITH STRUCTURE AND CLARITY?
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '780px', margin: '0 auto' }}>
            Most learners understand written English easily. The friction happens during live speech: long pauses, mental translation, overusing fillers, and disorganized thoughts when asked unscripted questions.
          </p>
        </div>

        {/* Why Generic Classes Fail Banner */}
        <div style={{ background: 'var(--bg-sage)', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '1.75rem 2rem', marginBottom: '3.5rem', maxWidth: '960px', margin: '0 auto 3.5rem auto' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ padding: '0.5rem', background: 'var(--accent-amber-light)', color: 'var(--accent-amber)', borderRadius: '8px', flexShrink: 0, marginTop: '0.1rem' }}>
              <AlertCircle size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--accent-teal)', marginBottom: '0.35rem' }}>
                Why generic English courses don't solve speaking problems
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                Traditional courses focus on memorising grammar rules or listening passively in large groups. But spoken communication is an active real-time skill. Without live 1-on-1 speaking practice, targeted correction, and error tracking, hesitation remains unchanged.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Problem Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {COMMON_PROBLEMS.map((prob) => (
            <div key={prob.id} className="card" style={{ padding: '1.75rem', borderLeft: '4px solid var(--accent-teal)', background: 'var(--bg-primary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(15, 76, 92, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-teal)', fontWeight: '800', fontSize: '0.85rem' }}>
                  {prob.code}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)' }}>
                  {prob.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                "{prob.description}"
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenApplication} className="btn btn-amber" style={{ padding: '1rem 2.2rem' }}>
            Apply for the Programme <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
