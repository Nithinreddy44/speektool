import React, { useState } from 'react';
import { Mic, ArrowRight, ShieldCheck, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenApplication, onNavigate, activeTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view, anchorId) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    if (anchorId) {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <a href="#hero" onClick={() => handleNavClick('landing')} className="brand-logo">
            <div className="param-icon" style={{ width: 36, height: 36, background: '#1E293B', color: '#FAF9F6', borderRadius: '6px', flexShrink: 0 }}>
              <Mic size={20} />
            </div>
            <span>SpeakSkool</span>
          </a>

          {/* Single-line Desktop Navigation Links */}
          <ul className="nav-links">
            <li><a href="#problem" onClick={() => handleNavClick('landing')} className="nav-link">Problem</a></li>
            <li><a href="#programme" onClick={() => handleNavClick('landing')} className="nav-link">Programme</a></li>
            <li><a href="#assessment" onClick={() => handleNavClick('landing')} className="nav-link">8 Parameters</a></li>
            <li><a href="#deliverables" onClick={() => handleNavClick('landing')} className="nav-link">Deliverables</a></li>
            <li><a href="#how-it-works" onClick={() => handleNavClick('landing')} className="nav-link">How It Works</a></li>
            <li><a href="#investment" onClick={() => handleNavClick('landing')} className="nav-link">Investment</a></li>
            <li><a href="#faq" onClick={() => handleNavClick('landing')} className="nav-link">FAQ</a></li>
            <li>
              <button
                onClick={() => handleNavClick('admin')}
                className={`nav-link ${activeTab === 'admin' ? 'text-gold active-link' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <ShieldCheck size={15} /> Coach Portal
              </button>
            </li>
          </ul>

          {/* Desktop CTA & Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <button onClick={onOpenApplication} className="btn btn-primary btn-sm nav-cta-btn" style={{ whiteSpace: 'nowrap' }}>
              <span className="desktop-text">Apply for the Programme</span>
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

      {/* Mobile Slide-Down Menu Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-overlay">
          <a href="#problem" onClick={() => handleNavClick('landing', 'problem')} className="nav-link">The Problem</a>
          <a href="#programme" onClick={() => handleNavClick('landing', 'programme')} className="nav-link">Programme & Personalisation</a>
          <a href="#assessment" onClick={() => handleNavClick('landing', 'assessment')} className="nav-link">8 Parameters Assessment</a>
          <a href="#deliverables" onClick={() => handleNavClick('landing', 'deliverables')} className="nav-link">What You Receive</a>
          <a href="#how-it-works" onClick={() => handleNavClick('landing', 'how-it-works')} className="nav-link">How It Works</a>
          <a href="#investment" onClick={() => handleNavClick('landing', 'investment')} className="nav-link">Programme Investment (₹10,000)</a>
          <a href="#faq" onClick={() => handleNavClick('landing', 'faq')} className="nav-link">FAQ</a>
          
          <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenApplication(); }} 
              className="btn btn-gold" 
              style={{ width: '100%', padding: '1rem' }}
            >
              Apply for the Programme <ArrowRight size={18} />
            </button>

            <button 
              onClick={() => handleNavClick('admin')} 
              className="btn btn-outline" 
              style={{ width: '100%', color: '#F8FAFC', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              <ShieldCheck size={18} /> Coach Portal Login
            </button>
          </div>
        </div>
      )}
    </>
  );
}
