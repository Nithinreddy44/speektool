import React from 'react';
import { ArrowRight, UserCheck, BarChart3, RefreshCw } from 'lucide-react';

export default function Hero({ onOpenApplication }) {
  return (
    <section id="hero" style={{ padding: '5.5rem 0 4.5rem 0', background: 'linear-gradient(180deg, #FBFBF9 0%, #F3F4F1 100%)', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
          
          {/* Badge */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <span className="badge badge-navy">
              <UserCheck size={14} /> Personalised 1-on-1 Coaching • No Group Classes
            </span>
          </div>

          {/* Main Headline */}
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', color: '#0F172A', fontWeight: '800', marginBottom: '1.25rem', lineHeight: '1.18' }}>
            Speak Confidently & Master Professional Communication in <span className="text-gold">8 Weeks</span>
          </h1>

          {/* Supporting Statement */}
          <p style={{ fontSize: '1.15rem', color: '#475569', maxWidth: '760px', margin: '0 auto 2.5rem auto', lineHeight: '1.65', fontWeight: '400' }}>
            A personalised 8-week, one-on-one communication coaching programme designed for Indian students and working professionals who want measurable improvement in real-world conversations, interviews, and workplace meetings.
          </p>

          {/* Primary & Secondary CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginBottom: '3.5rem' }}>
            <button onClick={onOpenApplication} className="btn btn-primary" style={{ padding: '1rem 2.2rem', fontSize: '1.05rem' }}>
              Apply for the Programme <ArrowRight size={18} />
            </button>
            <a href="#how-it-works" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.05rem' }}>
              See How It Works
            </a>
          </div>

          {/* Quick Feature Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            
            <div style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: '8px', border: '1px solid #E2E8F0', textAlign: 'left', display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(30, 41, 59, 0.08)', borderRadius: '6px', color: '#1E293B', flexShrink: 0 }}>
                <UserCheck size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.2rem' }}>Strictly 1-on-1 Coaching</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.5' }}>100% individual focus with zero group distractions</p>
              </div>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: '8px', border: '1px solid #E2E8F0', textAlign: 'left', display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(197, 155, 39, 0.12)', borderRadius: '6px', color: '#C59B27', flexShrink: 0 }}>
                <BarChart3 size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.2rem' }}>8-Parameter Assessment</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.5' }}>Baseline diagnostic evaluation report before coaching</p>
              </div>
            </div>

            <div style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: '8px', border: '1px solid #E2E8F0', textAlign: 'left', display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
              <div style={{ padding: '0.5rem', background: 'rgba(5, 150, 105, 0.1)', borderRadius: '6px', color: '#059669', flexShrink: 0 }}>
                <RefreshCw size={20} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.2rem' }}>Progress-Based Workbooks</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748B', lineHeight: '1.5' }}>Weekly workbooks adapted to your actual growth</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
