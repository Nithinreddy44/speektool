import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowRight } from 'lucide-react';
import { loginCoachPasscode } from '../services/db';

export default function AdminLogin({ onLoginSuccess, onBackToHome }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const res = loginCoachPasscode(passcode);
    if (res.success) {
      onLoginSuccess();
    } else {
      setError(res.error || 'Invalid admin passcode.');
    }
  };

  return (
    <div style={{ padding: '5rem 0', minHeight: '85vh', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '440px' }}>
        
        <div className="card" style={{ padding: '2.5rem 2rem', background: 'var(--bg-surface)', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-light)' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ width: 56, height: 56, background: 'var(--accent-teal)', color: '#FFFFFF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
              <ShieldCheck size={30} />
            </div>
            <span className="badge badge-teal" style={{ marginBottom: '0.5rem', fontSize: '0.75rem' }}>
              Private Coach Portal
            </span>
            <h2 style={{ fontSize: '1.6rem', color: 'var(--text-main)', marginTop: '0.25rem' }}>
              Coach Authentication
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Restricted area. Please enter your coach admin passcode.
            </p>
          </div>

          {error && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#B91C1C', padding: '0.75rem', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '1.25rem', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Admin Passcode</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  required
                  placeholder="Enter passcode (default: coach123)"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  value={passcode}
                  onChange={e => setPasscode(e.target.value)}
                />
                <Lock size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '0.25rem' }}>
                Demo default passcode: <code>coach123</code>
              </span>
            </div>

            <button type="submit" className="btn btn-amber" style={{ padding: '0.9rem', fontSize: '1rem' }}>
              Authenticate & Open CRM Dashboard <ArrowRight size={18} />
            </button>

            <button 
              type="button" 
              onClick={onBackToHome} 
              className="btn btn-outline btn-sm"
              style={{ border: 'none', color: 'var(--text-muted)', marginTop: '0.5rem' }}
            >
              Return to Public Website
            </button>
          </form>

        </div>

      </div>
    </div>
  );
}
