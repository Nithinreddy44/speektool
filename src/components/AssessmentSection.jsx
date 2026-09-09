import React, { useState } from 'react';
import { BarChart3, CheckCircle2, ArrowRight, HelpCircle, FileText } from 'lucide-react';
import { COMMUNICATION_PARAMETERS } from '../constants/programmeData';

export default function AssessmentSection({ onOpenApplication }) {
  const [selectedParam, setSelectedParam] = useState(COMMUNICATION_PARAMETERS[0]);

  return (
    <section id="assessment" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Diagnostic Baseline</span>
          <h2>The 8-Parameter Assessment</h2>
          <p>
            Before live coaching begins, your communication ability is systematically evaluated across eight distinct parameters. This provides a clear, objective baseline of your strengths and root friction points.
          </p>
        </div>

        {/* 8 Parameters Placeholder Grid */}
        <div className="param-grid" style={{ marginBottom: '3.5rem' }}>
          {COMMUNICATION_PARAMETERS.map((param) => {
            const isSelected = selectedParam.id === param.id;

            return (
              <div
                key={param.id}
                onClick={() => setSelectedParam(param)}
                className="param-card"
                style={{
                  cursor: 'pointer',
                  borderColor: isSelected ? '#1E293B' : '#E2E8F0',
                  boxShadow: isSelected ? '0 4px 16px -2px rgba(15, 23, 42, 0.15)' : 'none',
                  background: isSelected ? '#FBFBF9' : '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="param-icon" style={{ backgroundColor: `${param.color}15`, color: param.color }}>
                    <BarChart3 size={20} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: param.color, background: `${param.color}10`, padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    Parameter 0{param.paramNumber}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#0F172A', marginTop: '0.5rem' }}>
                  {param.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#475569', flexGrow: 1, lineHeight: '1.5' }}>
                  {param.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Selected Parameter Focus Box */}
        <div style={{ background: '#F8FAFC', border: '1px solid #CBD5E1', padding: '2.25rem', borderRadius: '12px', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-navy">Parameter #{selectedParam.paramNumber} Spotlight</span>
            <span style={{ fontSize: '0.85rem', color: '#64748B' }}>[Placeholder Structure - Editable by Coach]</span>
          </div>

          <h3 style={{ fontSize: '1.5rem', color: '#0F172A', fontWeight: '700', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
            {selectedParam.name}
          </h3>

          <p style={{ fontSize: '1rem', color: '#334155', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {selectedParam.description}
          </p>

          <div style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '0.875rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <FileText className="text-gold" size={20} />
            <span>
              <strong>Diagnostic Note:</strong> You receive a written score and coach evaluation for this parameter in your baseline <strong>Personalised Assessment Report</strong>.
            </span>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <button onClick={onOpenApplication} className="btn btn-primary" style={{ padding: '1rem 2.2rem' }}>
            Apply for the Programme <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
