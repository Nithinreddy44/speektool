import React, { useState } from 'react';
import { BarChart3, ArrowRight, FileText, CheckCircle2, UserCheck, ShieldCheck } from 'lucide-react';
import { COMMUNICATION_PARAMETERS } from '../constants/programmeData';

export default function AssessmentSection({ onOpenApplication }) {
  const [selectedParam, setSelectedParam] = useState(COMMUNICATION_PARAMETERS[0]);

  return (
    <section id="assessment" style={{ padding: '6rem 0', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-teal">Progress Measurement</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            How We Measure Progress Across 8 Parameters
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '780px', margin: '0 auto' }}>
            Progress is not measured by vague feelings. We evaluate speaking performance, recorded drills, recurring error patterns, filler frequency, and structure across eight official parameters.
          </p>
        </div>

        {/* 8 Parameters Grid */}
        <div className="param-grid" style={{ marginBottom: '3.5rem' }}>
          {COMMUNICATION_PARAMETERS.map((param) => {
            const isSelected = selectedParam.id === param.id;
            const isCoachParam = param.paramNumber === 8;

            return (
              <div
                key={param.id}
                onClick={() => setSelectedParam(param)}
                className="param-card"
                style={{
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent-teal)' : 'var(--border-light)',
                  boxShadow: isSelected ? 'var(--shadow-md)' : 'none',
                  background: isSelected ? 'var(--bg-sage)' : isCoachParam ? 'var(--bg-primary)' : 'var(--bg-surface)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="param-icon" style={{ background: isCoachParam ? 'var(--accent-amber-light)' : 'rgba(15, 76, 92, 0.08)', color: isCoachParam ? 'var(--accent-amber)' : 'var(--accent-teal)' }}>
                    <BarChart3 size={20} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: isCoachParam ? '#92400E' : 'var(--accent-teal)', background: isCoachParam ? 'var(--accent-amber-light)' : 'rgba(15, 76, 92, 0.1)', padding: '0.2rem 0.55rem', borderRadius: '4px' }}>
                    0{param.paramNumber} • {param.responsibility}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', marginTop: '0.5rem' }}>
                  {param.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', flexGrow: 1, lineHeight: '1.5' }}>
                  {param.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Parameter Details Box */}
        <div style={{ background: 'var(--bg-sage)', border: '1px solid var(--border-light)', padding: '2rem 2.25rem', borderRadius: '12px', marginBottom: '3.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-teal">Parameter 0{selectedParam.paramNumber} Deep Dive</span>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', color: selectedParam.paramNumber === 8 ? 'var(--accent-amber)' : 'var(--accent-teal)' }}>
              ({selectedParam.responsibility})
            </span>
          </div>

          <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', fontWeight: '800', marginBottom: '0.5rem' }}>
            {selectedParam.name}
          </h3>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-main)', lineHeight: '1.6', marginBottom: '1.25rem' }}>
            "{selectedParam.description}"
          </p>

          <div style={{ background: 'var(--bg-surface)', padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <FileText className="text-teal" size={20} style={{ flexShrink: 0 }} />
            <span>
              {selectedParam.paramNumber === 8 
                ? "This parameter is Jaswanth's direct responsibility: reviewing baseline recordings, tracking filler counts, logging recurring errors, and adjusting weekly training priorities."
                : "You practise this parameter continuously in live sessions and recorded daily drills using guided frameworks."}
            </span>
          </div>
        </div>

        {/* Periodic Report Cards & Final Reassessment Section */}
        <div style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-light)', borderRadius: '16px', padding: '2.5rem', marginBottom: '3.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 2.5rem auto' }}>
            <span className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>Report Cards & Reassessment</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
              Periodic Review Cards Every 2–3 Weeks
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              "Every 2–3 weeks, your progress is reviewed through a personalised report card. The report card helps identify what is improving, what is still holding you back, and what the next training priority should be."
            </p>
          </div>

          {/* Visual Assessment Flow: START -> PROGRESS -> REASSESSMENT */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', background: 'var(--bg-surface)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            
            <div style={{ textAlign: 'center', minWidth: '180px', flex: '1' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(15, 76, 92, 0.1)', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto', fontWeight: '800' }}>
                01
              </div>
              <strong style={{ fontSize: '1rem', color: 'var(--text-main)', display: 'block' }}>START</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Initial Baseline Assessment (8 Parameters)</span>
            </div>

            <div style={{ fontSize: '1.5rem', color: 'var(--accent-amber)', fontWeight: '900' }}>→</div>

            <div style={{ textAlign: 'center', minWidth: '180px', flex: '1' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-amber-light)', color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto', fontWeight: '800' }}>
                02
              </div>
              <strong style={{ fontSize: '1rem', color: 'var(--text-main)', display: 'block' }}>PROGRESS</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Periodic Report Cards Every 2–3 Weeks</span>
            </div>

            <div style={{ fontSize: '1.5rem', color: 'var(--accent-amber)', fontWeight: '900' }}>→</div>

            <div style={{ textAlign: 'center', minWidth: '180px', flex: '1' }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(15, 76, 92, 0.1)', color: 'var(--accent-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem auto', fontWeight: '800' }}>
                03
              </div>
              <strong style={{ fontSize: '1rem', color: 'var(--text-main)', display: 'block' }}>REASSESSMENT</strong>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Final Comparison Report & Certification</span>
            </div>

          </div>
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
