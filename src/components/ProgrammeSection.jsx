import React from 'react';
import { Calendar, RefreshCw, CheckCircle2, Clock, ShieldCheck, ArrowRight, Video, Target, Award, PlayCircle, Activity } from 'lucide-react';

export default function ProgrammeSection({ onOpenApplication }) {
  const visualSteps = [
    'ASSESS', 'TRAIN', 'PRACTISE', 'RECORD', 'CORRECT', 'REPEAT', 'MEASURE', 'REASSESS'
  ];

  return (
    <section id="methodology" style={{ padding: '6rem 0', background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-teal">Programme Methodology</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
            A Structured Development System, Not Random English Exercises
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '780px', margin: '0 auto' }}>
            Our coaching methodology uses evidence-based practice, recorded drills, targeted error tracking, and structured speaking frameworks to build lasting spoken clarity.
          </p>
        </div>

        {/* Visual Conceptual Framework Banner */}
        <div style={{ background: 'var(--accent-teal)', color: '#FFFFFF', padding: '2.5rem 2rem', borderRadius: '16px', marginBottom: '4rem', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', background: 'rgba(255,255,255,0.15)', padding: '0.35rem 1rem', borderRadius: '20px' }}>
              The Coaching Process Framework
            </span>
            <h3 style={{ fontSize: '1.6rem', color: '#FFFFFF', marginTop: '0.75rem', fontWeight: '800' }}>
              HOW YOU PROGRESS ACROSS 8 WEEKS
            </h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            {visualSteps.map((step, idx) => (
              <React.Fragment key={step}>
                <div style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', padding: '0.6rem 1.1rem', borderRadius: '8px', fontWeight: '800', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
                  {step}
                </div>
                {idx < visualSteps.length - 1 && (
                  <span style={{ color: 'var(--accent-amber)', fontWeight: '900', fontSize: '1rem' }}>→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Structured Frameworks Spotlight Card */}
        <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-light)', borderRadius: '14px', padding: '2.5rem 2rem', marginBottom: '3.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 2.5rem auto' }}>
            <span className="badge badge-amber" style={{ marginBottom: '0.75rem' }}>Speaking Frameworks</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
              Replace Mental Hesitation with Proven Frameworks
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              Instead of speaking spontaneously without structure, you learn actionable frameworks that give your answers clear boundaries and natural rhythm.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            
            <div style={{ background: 'var(--bg-sage)', padding: '1.5rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
              <strong style={{ fontSize: '1.1rem', color: 'var(--accent-teal)', display: 'block', marginBottom: '0.4rem', fontWeight: '800' }}>Opening–Middle–Close</strong>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Structure any explanation or response with a clear beginning, detailed core, and concise conclusion.</p>
            </div>

            <div style={{ background: 'var(--bg-sage)', padding: '1.5rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
              <strong style={{ fontSize: '1.1rem', color: 'var(--accent-teal)', display: 'block', marginBottom: '0.4rem', fontWeight: '800' }}>Rule of Three + Signposts</strong>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Organise complex technical or workplace ideas into 3 crisp points using signpost words ('First', 'Additionally', 'Finally').</p>
            </div>

            <div style={{ background: 'var(--bg-sage)', padding: '1.5rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
              <strong style={{ fontSize: '1.1rem', color: 'var(--accent-teal)', display: 'block', marginBottom: '0.4rem', fontWeight: '800' }}>PREP Framework</strong>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Point → Reason → Example → Point. Master crisp opinion delivery during meetings and discussions.</p>
            </div>

            <div style={{ background: 'var(--bg-sage)', padding: '1.5rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
              <strong style={{ fontSize: '1.1rem', color: 'var(--accent-teal)', display: 'block', marginBottom: '0.4rem', fontWeight: '800' }}>STAR Framework</strong>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>Situation → Task → Action → Result. Deliver high-impact, memorable behavioral interview responses.</p>
            </div>

          </div>
        </div>

        {/* Development System Formula Box */}
        <div style={{ border: '2px solid var(--accent-teal)', borderRadius: '16px', padding: '2.5rem', background: 'var(--bg-surface)', marginBottom: '3.5rem' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--accent-amber)', display: 'block', marginBottom: '0.5rem' }}>
              The Core Equation
            </span>
            <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.9rem)', color: 'var(--accent-teal)', fontWeight: '800' }}>
              LIVE COACHING + DAILY SELF-PRACTICE = THE DEVELOPMENT SYSTEM
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            
            {/* Coach Role */}
            <div style={{ background: 'var(--bg-sage)', padding: '1.75rem', borderRadius: '12px' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--accent-teal)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} /> What The Coach Provides:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-teal)" /> Personalised speech diagnosis</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-teal)" /> Speaking frameworks & signposts</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-teal)" /> Targeted feedback & recurring error logs</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-teal)" /> Custom weekly practice workbooks</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-teal)" /> Periodic report cards & final reassessment</li>
              </ul>
            </div>

            {/* Learner Role */}
            <div style={{ background: 'var(--bg-primary)', padding: '1.75rem', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={20} color="var(--accent-amber)" /> What The Learner Owns:
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-amber)" /> Daily self-practice (speaking aloud)</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-amber)" /> Recording audio drills when assigned</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-amber)" /> Applying corrections consistently</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-amber)" /> Independent English content exposure</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={16} color="var(--accent-amber)" /> Showing disciplined effort outside sessions</li>
              </ul>
            </div>

          </div>

        </div>

        {/* 4 Pillars Summary Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          
          <div className="card" style={{ padding: '1.75rem', background: 'var(--bg-surface)' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(15, 76, 92, 0.08)', borderRadius: '6px', width: 'fit-content', color: 'var(--accent-teal)', marginBottom: '1rem' }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              2 Months / 8 Weeks
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
              Structured timeline to replace hesitation with clear speaking habits.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: 'var(--bg-surface)' }}>
            <div style={{ padding: '0.6rem', background: 'var(--accent-amber-light)', borderRadius: '6px', width: 'fit-content', color: 'var(--accent-amber)', marginBottom: '1rem' }}>
              <Video size={24} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              16+ Live 1-on-1 Sessions
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
              2 live sessions every week (Saturday & Sunday standard, Monday optional).
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: 'var(--bg-surface)' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(15, 76, 92, 0.08)', borderRadius: '6px', width: 'fit-content', color: 'var(--accent-teal)', marginBottom: '1rem' }}>
              <Target size={24} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Recorded Drills & Tracking
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
              Recording speech, tracking recurring error patterns, and re-testing baseline metrics.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: 'var(--bg-surface)' }}>
            <div style={{ padding: '0.6rem', background: 'var(--accent-amber-light)', borderRadius: '6px', width: 'fit-content', color: 'var(--accent-amber)', marginBottom: '1rem' }}>
              <Award size={24} />
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Reassessment & Certification
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
              Final communication reassessment report and official completion certification.
            </p>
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
