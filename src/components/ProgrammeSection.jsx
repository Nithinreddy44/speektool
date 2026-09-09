import React from 'react';
import { Calendar, RefreshCw, CheckCircle2, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export default function ProgrammeSection({ onOpenApplication }) {
  return (
    <section id="programme" style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Programme Structure & Personalisation</span>
          <h2>Designed Around Your Actual Progress, Not a Fixed Template</h2>
          <p>
            An intensive 8-week, progress-driven 1-on-1 coaching experience tailored specifically to your speech habits, daily schedule, and professional goals.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
          
          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(30, 41, 59, 0.08)', borderRadius: '6px', width: 'fit-content', color: '#1E293B', marginBottom: '1rem' }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              8 Weeks Duration
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.6' }}>
              2 full months of continuous focus—long enough to rewire speech anxiety into automatic, articulate communication habits.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(197, 155, 39, 0.12)', borderRadius: '6px', width: 'fit-content', color: '#C59B27', marginBottom: '1rem' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              2 Mandatory 1-on-1 Sessions / Week
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.6' }}>
              Saturday and Sunday are standard session days. Every single minute is dedicated strictly to your individual speech.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(5, 150, 105, 0.1)', borderRadius: '6px', width: 'fit-content', color: '#059669', marginBottom: '1rem' }}>
              <Calendar size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              Monday Optional Session
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.6' }}>
              An optional additional 1-on-1 session on Mondays depending on your availability and weekly practice requirements.
            </p>
          </div>

          <div className="card" style={{ padding: '1.75rem', background: '#FFFFFF' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(124, 58, 237, 0.1)', borderRadius: '6px', width: 'fit-content', color: '#7C3AED', marginBottom: '1rem' }}>
              <RefreshCw size={24} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.5rem' }}>
              Progress-Based Coaching
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.6' }}>
              Your coach evaluates your live performance every weekend and updates your practice protocol for the coming week.
            </p>
          </div>

        </div>

        {/* Dynamic Personalisation Spotlight Box */}
        <div style={{ background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)', color: '#FFFFFF', padding: '3rem 2.5rem', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            
            <span className="badge" style={{ background: 'rgba(197, 155, 39, 0.2)', color: '#FCD34D', borderColor: '#C59B27', marginBottom: '1rem' }}>
              <RefreshCw size={14} /> Personalised Weekly Adaptation
            </span>

            <h3 style={{ fontSize: '2rem', color: '#FFFFFF', marginBottom: '1.25rem', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>
              "This isn't a fixed syllabus."
            </h3>

            <p style={{ fontSize: '1.1rem', color: '#CBD5E1', lineHeight: '1.7', marginBottom: '2rem' }}>
              Static recorded courses force everyone through the exact same video lessons regardless of their actual bottlenecks. In this programme, your weekly workbook is created dynamically according to your actual progress, recorded mistakes, and growth from the previous week. The programme adapts to you—not the other way around.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#F1F5F9' }}>
                <CheckCircle2 size={18} className="text-gold" /> Adapted Weekly Workbooks
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#F1F5F9' }}>
                <CheckCircle2 size={18} className="text-gold" /> Targeted Speech Drills
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem', color: '#F1F5F9' }}>
                <CheckCircle2 size={18} className="text-gold" /> Real Workplace Case Audits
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
