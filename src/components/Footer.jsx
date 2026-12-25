import React from 'react';
import { Mic, ShieldCheck } from 'lucide-react';
import { PROGRAMME_DETAILS } from '../constants/programmeData';

export default function Footer({ onNavigate }) {
  return (
    <footer style={{ background: '#0A3743', color: '#FFFFFF', padding: '4rem 0 2rem 0', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
          
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{ width: 36, height: 36, background: 'var(--accent-amber)', color: '#FFFFFF', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mic size={20} />
              </div>
              <span style={{ fontSize: '1.35rem', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-0.02em' }}>SpeakSkool</span>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              Personalised 2-month 1-on-1 English Communication Coaching Programme by Jaswanth Kumar G. Built around your progress, not random English lessons.
            </p>

            <a 
              href={PROGRAMME_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-amber)', fontSize: '0.9rem', fontWeight: '600', textDecoration: 'none' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              Follow @jaswanth_speaks
            </a>
          </div>

          {/* Program Overview */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Programme Overview
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)' }}>
              <li>2 Months (8 Weeks) Duration</li>
              <li>16+ Live 1-on-1 Sessions</li>
              <li>Saturday & Sunday (Standard)</li>
              <li>Monday (Optional Availability)</li>
              <li>8-Parameter Diagnostic Assessment</li>
              <li>Periodic Report Cards (Every 2–3 Weeks)</li>
              <li>Progress-Adapted Workbooks</li>
            </ul>
          </div>

          {/* Investment & Offer */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: '#FFFFFF', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Investment Offer
            </h4>
            <p style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--accent-amber)', marginBottom: '0.35rem' }}>
              ₹10,000 Total Offer
            </p>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', marginBottom: '0.5rem' }}>
              Usual Price: <s style={{ opacity: 0.7 }}>₹16,000</s> (Save ₹6,000 / 37.5% OFF)
            </p>
            <p style={{ fontSize: '0.9rem', color: '#FFFFFF', fontWeight: '600', marginBottom: '1.25rem' }}>
              Payment Plan: ₹5,000/month × 2 months
            </p>

            <button 
              onClick={() => onNavigate('admin')} 
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)', color: '#FFFFFF', padding: '0.5rem 1rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <ShieldCheck size={16} /> Coach Portal Login
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
          <p>© {new Date().getFullYear()} SpeakSkool by Jaswanth Kumar G. Personalised 1-on-1 English Communication Coaching.</p>
        </div>

      </div>
    </footer>
  );
}
