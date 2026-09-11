import React from 'react';
import { Mic, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer style={{ background: '#0F172A', color: '#F8FAFC', padding: '4rem 0 2rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{ width: 32, height: 32, background: '#C59B27', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0F172A' }}>
                <Mic size={18} />
              </div>
              <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#FFFFFF' }}>SpeakSkool</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: '1.6' }}>
              Personalised 2-Month, 1-on-1 English Communication Coaching Programme for Indian students and working professionals.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Programme Focus
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li>• 8-Parameter Communication Assessment</li>
              <li>• Live Weekend Coaching (Sat & Sun)</li>
              <li>• Optional Monday Sessions</li>
              <li>• Personalised Weekly Workbooks</li>
              <li>• Interview & Workplace Communication</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Navigation & Admin
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li><a href="#assessment" style={{ color: '#CBD5E1', textDecoration: 'none' }}>8 Parameters</a></li>
              <li><a href="#programme" style={{ color: '#CBD5E1', textDecoration: 'none' }}>8-Week Structure</a></li>
              <li><a href="#investment" style={{ color: '#CBD5E1', textDecoration: 'none' }}>Programme Investment (₹10,000)</a></li>
              <li>
                <button onClick={() => onNavigate('admin')} style={{ background: 'none', border: 'none', color: '#C59B27', cursor: 'pointer', padding: 0, font: 'inherit', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <ShieldCheck size={16} /> Coach Admin Portal
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div style={{ borderTop: '1px solid #1E293B', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: '#64748B' }}>
          <p>© {new Date().getFullYear()} SpeakSkool Communication Coaching. All rights reserved.</p>
          <p>Designed for Indian Students & Working Professionals</p>
        </div>
      </div>
    </footer>
  );
}
