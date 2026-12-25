import React, { useState } from 'react';
import { BookOpen, MessageSquare, Zap, ShieldCheck, RefreshCw, ArrowRight, Video, FileSpreadsheet, Award } from 'lucide-react';

export default function DeliverablesSection({ onOpenApplication }) {
  const [activeTab, setActiveTab] = useState('modules'); // 'modules' | 'coaching' | 'workbooks' | 'community'

  const deliverables = [
    {
      id: 'modules',
      icon: <BookOpen size={26} />,
      title: "60-Day Masterclass System",
      description: "Structured step-by-step video training breaking down every nuance of speech mechanics, pausing, and narrative framing."
    },
    {
      id: 'coaching',
      icon: <Zap size={26} />,
      title: "16+ Live 1-on-1 Sessions",
      description: "Dedicated live 1-on-1 sessions every week with real-time speech correction and live feedback."
    },
    {
      id: 'workbooks',
      icon: <FileSpreadsheet size={26} />,
      title: "Personalized Workbooks",
      description: "Weekly practical workbooks built specifically from your actual speech diagnostic and recurring error logs."
    },
    {
      id: 'community',
      icon: <MessageSquare size={26} />,
      title: "Private Community Hub",
      description: "An exclusive space to submit audio assignments, get 1-1 coach feedback, and connect with ambitious peers."
    }
  ];

  const tabPreviews = {
    modules: {
      tag: "📹 60-Day Speech Curriculum",
      title: "Structured Video Lessons & Speech Exercises",
      desc: "Short 15-minute daily lessons covering pausing mechanics, eliminating stutter loops, and building instant response structures."
    },
    coaching: {
      tag: "🎯 1-on-1 Personal Coaching",
      title: "100% Individual Live Practice & Real-Time Feedback",
      desc: "No group distractions. Every session focuses entirely on your specific speech friction points."
    },
    workbooks: {
      tag: "📝 Personalized Progress Workbooks",
      title: "Custom Practice Assignments Adapted to You",
      desc: "Workbooks updated weekly to target your exact filler frequency and vocabulary retrieval speed."
    },
    community: {
      tag: "💬 Exclusive Community Hub",
      title: "Direct Access to Coach & Daily Accountability",
      desc: "Submit daily 1-minute voice clips for audio feedback and stay motivated alongside fellow professionals."
    }
  };

  return (
    <section id="deliverables" style={{ padding: '5rem 0', background: 'rgba(18, 24, 38, 0.5)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="badge badge-teal" style={{ marginBottom: '0.85rem' }}>
            Tangible Deliverables
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 2.8rem)', fontWeight: '900', color: 'var(--text-main)', marginBottom: '0.75rem' }}>
            What All You Get
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: '640px', margin: '0 auto' }}>
            Click through the core components of the SpeakSkool 60-Day Communication System.
          </p>
        </div>

        {/* 4 Interactive Feature Selector Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '1.25rem', 
          marginBottom: '3rem',
          maxWidth: '1100px',
          margin: '0 auto 3rem auto'
        }}>
          {deliverables.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setActiveTab(item.id)}
              className="glass-card" 
              style={{ 
                padding: '1.75rem 1.4rem', 
                borderRadius: '20px', 
                cursor: 'pointer',
                borderColor: activeTab === item.id ? 'var(--accent-amber)' : 'var(--border-light)',
                background: activeTab === item.id ? 'rgba(245, 158, 11, 0.08)' : 'rgba(18, 24, 38, 0.6)',
                boxShadow: activeTab === item.id ? 'var(--shadow-amber)' : 'var(--shadow-sm)',
                transform: activeTab === item.id ? 'translateY(-4px)' : 'none',
                transition: 'all 0.25s ease'
              }}
            >
              <div style={{ 
                padding: '0.75rem', 
                background: activeTab === item.id ? 'var(--accent-amber)' : 'rgba(20, 184, 166, 0.1)', 
                color: activeTab === item.id ? '#000' : 'var(--accent-teal)', 
                borderRadius: '12px', 
                marginBottom: '1rem',
                display: 'inline-flex',
                transition: 'all 0.25s ease'
              }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55', margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Feature Preview Panel */}
        <div className="glass-card" style={{ 
          position: 'relative', 
          maxWidth: '900px', 
          margin: '0 auto 3.5rem auto', 
          borderRadius: '24px', 
          overflow: 'hidden', 
          border: '1px solid var(--border-subtle)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '0',
          background: 'var(--bg-surface)'
        }}>
          
          <div style={{ padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--accent-amber)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {tabPreviews[activeTab].tag}
            </span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1.3' }}>
              {tabPreviews[activeTab].title}
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.65', margin: 0 }}>
              {tabPreviews[activeTab].desc}
            </p>
            <div style={{ marginTop: '0.5rem' }}>
              <button 
                onClick={onOpenApplication}
                className="btn btn-amber"
                style={{ padding: '0.8rem 1.6rem', fontSize: '0.925rem', fontWeight: '800', borderRadius: '10px' }}
              >
                Enroll & Unlock Platform <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div style={{ position: 'relative', minHeight: '260px', overflow: 'hidden', background: '#090D16' }}>
            <div style={{ 
              position: 'absolute', 
              top: '10px', 
              right: '10px', 
              zIndex: 10, 
              background: 'rgba(0,0,0,0.8)', 
              color: '#F59E0B', 
              padding: '0.3rem 0.75rem', 
              borderRadius: '20px', 
              fontSize: '0.725rem', 
              fontWeight: '700', 
              border: '1px solid rgba(245,158,11,0.4)' 
            }}>
              📷 <span>[Upload Platform Screenshot]</span>
            </div>

            <img 
              src="/course_preview.jpg" 
              alt="Platform Preview" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

        </div>

      </div>
    </section>
  );
}


