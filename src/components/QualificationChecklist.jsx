import React from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';

export default function QualificationChecklist({ onOpenApplication }) {
  return (
    <section style={{ padding: '6rem 0', background: '#FBFBF9', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Is This Programme For You?</span>
          <h2>Clear Mutual Alignment Before You Apply</h2>
          <p>
            We take a limited number of clients per cohort to ensure strict 1-on-1 focus. Please review the criteria below.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', maxWidth: '960px', margin: '0 auto' }}>
          
          {/* Who It IS For */}
          <div className="card" style={{ borderTop: '4px solid #059669', background: '#FFFFFF' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#059669', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={22} /> THIS PROGRAMME IS FOR YOU IF:
            </h3>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> You are an Indian student or working professional preparing for job interviews, corporate promotions, or global client calls.
              </li>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> You can dedicate 4–6 hours per week (2 live weekend sessions + workbook practice).
              </li>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> You want direct, unvarnished feedback on your exact speech mistakes across the 8 parameters.
              </li>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#059669', fontWeight: 'bold' }}>✓</span> You understand that true speech transformation requires consistent 1-on-1 practice over 8 weeks.
              </li>
            </ul>
          </div>

          {/* Who It IS NOT For */}
          <div className="card" style={{ borderTop: '4px solid #DC2626', background: '#FFFFFF' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#DC2626', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <XCircle size={22} /> THIS IS NOT FOR YOU IF:
            </h3>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#DC2626', fontWeight: 'bold' }}>✕</span> You are looking for a cheap group batch where 30 students sit on mute watching slides.
              </li>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#DC2626', fontWeight: 'bold' }}>✕</span> You expect "overnight fluency magic" without doing weekly audio exercises and workbook assignments.
              </li>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#DC2626', fontWeight: 'bold' }}>✕</span> You cannot commit to Saturday and Sunday session schedules.
              </li>
              <li style={{ fontSize: '0.95rem', color: '#334155', display: 'flex', gap: '0.75rem' }}>
                <span style={{ color: '#DC2626', fontWeight: 'bold' }}>✕</span> You want static pre-recorded video lectures rather than live 1-on-1 coaching.
              </li>
            </ul>
          </div>

        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button onClick={onOpenApplication} className="btn btn-primary" style={{ padding: '1rem 2.2rem' }}>
            Confirm Your Eligibility & Apply <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
