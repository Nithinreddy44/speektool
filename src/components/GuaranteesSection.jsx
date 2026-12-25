import React from 'react';
import { WHAT_WE_DO_NOT_GUARANTEE } from '../constants/programmeData';
import { XCircle, ShieldAlert } from 'lucide-react';

export default function GuaranteesSection() {
  return (
    <section id="guarantees" style={{ padding: '5.5rem 0', background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container" style={{ maxWidth: '960px' }}>
        
        <div className="card" style={{ padding: '3rem 2.5rem', background: 'var(--bg-surface)', border: '2px solid var(--border-subtle)', borderRadius: '16px' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>
              <ShieldAlert size={14} /> Full Transparency
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.3rem)', fontWeight: '800', marginTop: '0.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
              What We CANNOT Guarantee
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '780px', margin: '0 auto' }}>
              We can control the quality of coaching, feedback, diagnostic assessments, and custom weekly workbooks. We cannot control how consistently you practise, how willing you are to learn, how much effort you put in outside sessions, or how quickly your individual learning process develops.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.15rem', marginBottom: '2.5rem' }}>
            {WHAT_WE_DO_NOT_GUARANTEE.map((item, idx) => (
              <div key={idx} style={{ background: 'var(--bg-sage)', padding: '1rem 1.25rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <XCircle size={18} color="#C53030" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: '600' }}>
                  No {item}
                </span>
              </div>
            ))}
          </div>

          <div style={{ background: 'rgba(15, 76, 92, 0.06)', border: '1px solid var(--border-teal)', padding: '1.25rem 1.5rem', borderRadius: '10px', textAlign: 'center' }}>
            <p style={{ fontSize: '0.95rem', color: 'var(--accent-teal)', fontWeight: '700', margin: 0, lineHeight: '1.6' }}>
              💡 This honesty is intentional. The programme provides the system, direction, and coaching. The learner's consistency determines how much of that system becomes a skill.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
