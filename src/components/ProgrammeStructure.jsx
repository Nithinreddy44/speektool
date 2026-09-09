import React from 'react';
import { Calendar, RefreshCw, CheckCircle2, Clock, Award, ShieldAlert } from 'lucide-react';
import { WEEKLY_ROADMAP_TEMPLATE } from '../constants/programmeData';

export default function ProgrammeStructure({ onOpenApplication }) {
  return (
    <section id="structure" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Programme Structure</span>
          <h2>2 Months. 16+ Live 1-on-1 Sessions. Zero Fluff.</h2>
          <p>
            Designed around your actual work schedule and specific communication bottlenecks. This is a progress-driven coaching relationship, not a recorded video library.
          </p>
        </div>

        {/* Schedule Breakdown Box */}
        <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '2rem', marginBottom: '3.5rem', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0F172A', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Calendar className="text-gold" size={24} /> Weekly Live Session Cadence
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            
            <div style={{ padding: '1.25rem', background: '#F8FAFC', borderRadius: '8px', borderLeft: '4px solid #1E293B' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A' }}>Saturday Session</h4>
                <span className="badge badge-navy" style={{ fontSize: '0.7rem' }}>Mandatory</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#475569' }}>
                Deep-dive speech practice, parameter drill reviews, and real-time correction of recorded errors.
              </p>
            </div>

            <div style={{ padding: '1.25rem', background: '#F8FAFC', borderRadius: '8px', borderLeft: '4px solid #1E293B' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#0F172A' }}>Sunday Session</h4>
                <span className="badge badge-navy" style={{ fontSize: '0.7rem' }}>Mandatory</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#475569' }}>
                Spontaneous thought structuring, role-play mock meetings, and high-pressure Q&A practice.
              </p>
            </div>

            <div style={{ padding: '1.25rem', background: '#FEF3C7', borderRadius: '8px', borderLeft: '4px solid #D97706' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#92400E' }}>Monday Session</h4>
                <span className="badge" style={{ fontSize: '0.7rem', background: '#FDE68A', color: '#78350F' }}>Optional</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#78350F' }}>
                Additional 1-on-1 session for clients needing extra practice or weekly work email audits.
              </p>
            </div>

          </div>
        </div>

        {/* Dynamic Workbook Methodology Spotlight */}
        <div style={{ background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)', color: '#FFFFFF', padding: '2.5rem', borderRadius: '12px', marginBottom: '4rem', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          <div>
            <span className="badge" style={{ background: 'rgba(197, 155, 39, 0.2)', color: '#FCD34D', borderColor: '#C59B27', marginBottom: '1rem' }}>
              <RefreshCw size={14} /> Progress-Driven Adaptation
            </span>

            <h3 style={{ fontSize: '1.75rem', color: '#FFFFFF', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>
              No Fixed Generic Curriculum. Your Workbook Adapts Weekly.
            </h3>

            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              Most courses force you through rigid pre-recorded modules. Here, your coach evaluates your actual performance every weekend and customizes your upcoming week's workbook to address your exact weak spots—whether it's speech speed, tense consistency, or interview anxiety.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#E2E8F0' }}>
                <CheckCircle2 size={18} className="text-gold" /> Personalized Speech Drills
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#E2E8F0' }}>
                <CheckCircle2 size={18} className="text-gold" /> Real Work Email Audits
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#E2E8F0' }}>
                <CheckCircle2 size={18} className="text-gold" /> Targeted Vocabulary Lists
              </div>
            </div>
          </div>
        </div>

        {/* 8-Week Roadmap Overview Timeline */}
        <div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0F172A', textAlign: 'center', marginBottom: '2.5rem', fontFamily: 'var(--font-serif)' }}>
            Typical 8-Week Progression Roadmap
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {WEEKLY_ROADMAP_TEMPLATE.map((w) => (
              <div key={w.week} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="badge badge-navy" style={{ fontSize: '0.75rem' }}>Week 0{w.week}</span>
                  <span style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: '600' }}>Module {w.week}/8</span>
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
                  {w.title}
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: '1.5' }}>
                  {w.focus}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlignment: 'center', textAlign: 'center', marginTop: '3.5rem' }}>
          <button onClick={onOpenApplication} className="btn btn-primary" style={{ padding: '1rem 2.2rem' }}>
            Start Your 8-Week 1-on-1 Journey
          </button>
        </div>

      </div>
    </section>
  );
}
