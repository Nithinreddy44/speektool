import React from 'react';
import { Calendar, RefreshCw, CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ProgrammeSection({ onOpenApplication }) {
  return (
    <section id="programme" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Programme Structure</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginTop: '0.75rem', marginBottom: '1rem', color: '#0F172A' }}>
            Personalised Around Your Progress
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#475569', lineHeight: '1.6', maxWidth: '760px', margin: '0 auto' }}>
            An 8-week, one-on-one coaching experience tailored specifically to your speech habits and goals.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          
          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(30, 41, 59, 0.08)', borderRadius: '6px', width: 'fit-content', color: '#1E293B', marginBottom: '1rem' }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              8 Weeks Duration
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.55' }}>
              2 full months of structured focus to build natural, comfortable speech habits.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(197, 155, 39, 0.12)', borderRadius: '6px', width: 'fit-content', color: '#C59B27', marginBottom: '1rem' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              16+ Live 1-on-1 Sessions
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.55' }}>
              2 live sessions every week — Saturday and Sunday. Strictly 1-on-1 with zero group classes.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(5, 150, 105, 0.1)', borderRadius: '6px', width: 'fit-content', color: '#059669', marginBottom: '1rem' }}>
              <Calendar size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              Optional Monday Sessions
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.55' }}>
              Monday sessions may be added optionally based on your availability and requirement.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '6px', width: 'fit-content', color: '#7C3AED', marginBottom: '1rem' }}>
              <RefreshCw size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              Progress-Based Workbooks
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.55' }}>
              Your weekly practice workbook is created based on your actual progress from sessions.
            </p>
          </div>

        </div>

        {/* Dynamic Personalisation Spotlight Box */}
        <div style={{ background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)', color: '#FFFFFF', padding: '3rem 2.5rem', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            
            <span className="badge" style={{ background: 'rgba(197, 155, 39, 0.2)', color: '#FCD34D', borderColor: '#C59B27', marginBottom: '1rem' }}>
              <RefreshCw size={14} /> Personalised Learning
            </span>

            <h3 style={{ fontSize: '2rem', color: '#FFFFFF', marginBottom: '1.25rem', fontWeight: '800', lineHeight: '1.2' }}>
              Adapted to Your Growth
            </h3>

            <p style={{ fontSize: '1.1rem', color: '#CBD5E1', lineHeight: '1.7', marginBottom: '2rem', fontWeight: '400' }}>
              Instead of following a rigid static syllabus, your weekly workbook is created based on your actual progress and feedback from live sessions. The programme adapts to your specific needs week after week.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#F1F5F9' }}>
                <CheckCircle2 size={18} className="text-gold" /> Personalised Weekly Workbooks
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#F1F5F9' }}>
                <CheckCircle2 size={18} className="text-gold" /> Targeted Speech Drills
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#F1F5F9' }}>
                <CheckCircle2 size={18} className="text-gold" /> Real Workplace Practice
              </div>
            </div>

            <button onClick={onOpenApplication} className="btn btn-gold" style={{ padding: '0.95rem 2.2rem', fontSize: '1.05rem' }}>
              Apply for the Programme <ArrowRight size={18} />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
