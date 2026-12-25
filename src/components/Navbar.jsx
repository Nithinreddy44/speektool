import React, { useState } from 'react';
import { Mic, ArrowRight, ShieldCheck, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenApplication, onNavigate, activeTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view, anchorId) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <a href="#hero" onClick={() => handleNavClick('landing')} className="brand-logo">
            <div className="param-icon" style={{ width: 36, height: 36, background: '#0F4C5C', color: '#FFFFFF', borderRadius: '6px', flexShrink: 0 }}>
              <Mic size={20} />
            </div>
            <span>SpeakSkool</span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="nav-links">
            <li><a href="#deliverables" onClick={() => handleNavClick('landing', 'deliverables')} className="nav-link">What You Get</a></li>
            <li><a href="#audience" onClick={() => handleNavClick('landing', 'audience')} className="nav-link">Who Is This For</a></li>
            <li><a href="#experience" onClick={() => handleNavClick('landing', 'experience')} className="nav-link">Why This Course</a></li>
            <li><a href="#investment" onClick={() => handleNavClick('landing', 'investment')} className="nav-link">Pricing</a></li>
            <li>
              <button
                onClick={() => handleNavClick('admin')}
                className={`nav-link ${activeTab === 'admin' ? 'text-teal active-link' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <ShieldCheck size={15} /> Coach Portal
              </button>
            </li>
          </ul>

          {/* Desktop CTA & Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <button onClick={onOpenApplication} className="btn btn-amber btn-sm nav-cta-btn" style={{ whiteSpace: 'nowrap' }}>
              <span className="desktop-text">Apply Now</span>
              <span className="mobile-text">Apply</span>
              <ArrowRight size={15} />
            </button>

            <button 
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-Down Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-nav-overlay">
          <a href="#deliverables" onClick={() => handleNavClick('landing', 'deliverables')} className="nav-link">What You Get</a>
          <a href="#audience" onClick={() => handleNavClick('landing', 'audience')} className="nav-link">Who Is This For</a>
          <a href="#experience" onClick={() => handleNavClick('landing', 'experience')} className="nav-link">Why This Course & Coach</a>
          <a href="#investment" onClick={() => handleNavClick('landing', 'investment')} className="nav-link">Pricing (₹10,000 Total)</a>
          
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenApplication(); }} 
              className="btn btn-amber" 
              style={{ width: '100%', padding: '1rem' }}
            >
              Apply for the Programme <ArrowRight size={18} />
            </button>

            <button 
              onClick={() => handleNavClick('admin')} 
              className="btn btn-outline" 
              style={{ width: '100%', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
            >
              <ShieldCheck size={18} /> Coach Portal Login
            </button>
          </div>
        </div>
      )}
    </>
  );
}
