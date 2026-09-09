import React, { useState } from 'react';
import { 
  Mic, CheckCircle2, BookOpen, Zap, FileText, 
  ShieldCheck, Headphones, Volume2, ArrowRight, HelpCircle 
} from 'lucide-react';
import { COMMUNICATION_PARAMETERS } from '../constants/programmeData';

const ICON_MAP = {
  Mic, CheckCircle2, BookOpen, Zap, FileText, 
  ShieldCheck, Headphones, Volume2
};

export default function Methodology({ onOpenApplication }) {
  const [selectedParam, setSelectedParam] = useState(COMMUNICATION_PARAMETERS[0]);

  return (
    <section id="methodology" style={{ padding: '6rem 0', background: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
      <div className="container">
        
        <div className="section-header">
          <span className="badge badge-navy">Diagnostics & Evaluation</span>
          <h2>The 8 Communication Parameters</h2>
          <p>
            Unlike generic English classes that treat speech as a single vague skill, we evaluate and coach you across 8 distinct, measurable parameters.
          </p>
        </div>

        {/* 8 Parameter Cards Grid */}
        <div className="param-grid" style={{ marginBottom: '3.5rem' }}>
          {COMMUNICATION_PARAMETERS.map((param) => {
            const IconComp = ICON_MAP[param.icon] || Mic;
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
                    <IconComp size={22} />
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: param.color, background: `${param.color}10`, padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    Param #{COMMUNICATION_PARAMETERS.indexOf(param) + 1}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginTop: '0.5rem' }}>
                  {param.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', flexGrow: 1 }}>
                  {param.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Dynamic Detail Card / Diagnostic Spotlight */}
        <div style={{ background: '#0F172A', color: '#F8FAFC', padding: '2.5rem', borderRadius: '12px', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <span className="badge" style={{ background: `${selectedParam.color}33`, color: '#F8FAFC', borderColor: selectedParam.color }}>
                Selected Focus Parameter
              </span>
              <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>Parameter #{COMMUNICATION_PARAMETERS.indexOf(selectedParam) + 1} of 8</span>
            </div>

            <h3 style={{ fontSize: '1.8rem', color: '#FFFFFF', marginBottom: '0.75rem', fontFamily: 'var(--font-serif)' }}>
              {selectedParam.name}
            </h3>

            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', marginBottom: '1.5rem', maxWidth: '800px', lineHeight: '1.6' }}>
              {selectedParam.description}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', background: '#1E293B', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#F1F5F9', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  🔍 What We Evaluate in Week 1
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#94A3B8' }}>
                  Your coach analyzes recorded speech snippets to pinpoint exact friction points in your {selectedParam.shortName.toLowerCase()} and assigns targeted drills.
                </p>
              </div>

              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#F1F5F9', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  📈 Expected 8-Week Transformation
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#94A3B8' }}>
                  Move from hesitation and internal translation to natural, authoritative, and precise English articulation during work calls and interviews.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#94A3B8' }}>
                Included in your baseline <strong>Personalised Assessment Report</strong>
              </span>
              <button onClick={onOpenApplication} className="btn btn-gold btn-sm">
                Get Assessed on all 8 Parameters <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
