import React from 'react';
import { ArrowRight, Briefcase, UserCheck, GraduationCap, Video, Rocket, Mic } from 'lucide-react';

export default function TargetAudienceSection({ onOpenApplication }) {
  const categories = [
    {
      icon: "👔",
      title: "Business Owners",
      desc: "For leaders who need to pitch, direct teams, and communicate their vision with authority and impact."
    },
    {
      icon: "🧑‍💼",
      title: "Working Professionals",
      desc: "For professionals who want to speak up clearly and effortlessly in executive meetings and presentations."
    },
    {
      icon: "🎓",
      title: "Students & Graduates",
      desc: "For individuals who want to excel in interviews, stand out, and feel confident in any group setting."
    },
    {
      icon: "🎥",
      title: "Content Creators",
      desc: "For creators who want to speak fluently on camera without scripts, pauses, or camera shyness."
    },
    {
      icon: "🧑‍💻",
      title: "Aspiring Entrepreneurs",
      desc: "Gain the voice, presence, and articulation to pitch to investors and convert leads effortlessly."
    },
    {
      icon: "🔊",
      title: "Public Speakers",
      desc: "Refine your delivery, eliminate fillers and anxiety, and captivate any audience with magnetic presence."
    }
  ];

  return (
    <section id="audience" style={{ padding: '4.5rem 0', background: 'var(--bg-primary)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', fontWeight: '900', color: 'var(--accent-amber)', marginBottom: '0.75rem' }}>
            Who Is This For
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto' }}>
            Engineered specifically for individuals who rely on spoken communication for career and business success.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem', 
          marginBottom: '3.5rem',
          maxWidth: '1100px',
          margin: '0 auto 3.5rem auto'
        }}>
          {categories.map((item, idx) => (
            <div key={idx} className="card" style={{ 
              padding: '2rem 1.75rem', 
              background: 'var(--bg-surface)', 
              borderRadius: '16px', 
              border: '1px solid var(--border-light)',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}>
              <div style={{ fontSize: '2.4rem', marginBottom: '0.75rem' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button 
            onClick={onOpenApplication} 
            className="btn btn-amber" 
            style={{ padding: '1rem 2.4rem', fontSize: '1.05rem', fontWeight: '700', borderRadius: '10px' }}
          >
            Join Program <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}

