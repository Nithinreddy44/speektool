import React, { useState, useEffect } from 'react';
import { 
  Award, CheckCircle2, AlertTriangle, ArrowLeft, 
  BarChart3, Calendar, FileText, Download, Sparkles, MessageSquare 
} from 'lucide-react';
import { getAssessmentReport } from '../services/db';
import { COMMUNICATION_PARAMETERS } from '../constants/programmeData';

export default function AssessmentReportView({ reportId, onBack }) {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReport() {
      setLoading(true);
      const data = await getAssessmentReport(reportId || 'rep-seed-001');
      setReport(data);
      setLoading(false);
    }
    loadReport();
  }, [reportId]);

  if (loading) {
    return (
      <div style={{ padding: '6rem 0', textAlign: 'center', minHeight: '60vh' }}>
        <p style={{ color: '#64748B' }}>Loading Communication Assessment Report...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div style={{ padding: '6rem 0', textAlign: 'center', minHeight: '60vh' }}>
        <h2>Report Not Found</h2>
        <p style={{ color: '#64748B', marginBottom: '1.5rem' }}>No assessment report found for ID: {reportId}</p>
        <button onClick={onBack} className="btn btn-primary">Return to App</button>
      </div>
    );
  }

  const parameterScores = report.parameter_scores || {};
  const offeredPrice = report.offered_price || 10000;

  return (
    <div style={{ padding: '4rem 0', background: '#FBFBF9', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Top Back Navigation */}
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} className="btn btn-outline btn-sm">
            <ArrowLeft size={16} /> Back to Homepage
          </button>
          <span className="badge badge-navy">Official Diagnostic Report</span>
        </div>

        {/* Main Report Container */}
        <div className="card" style={{ padding: '3rem 2.5rem', boxShadow: 'var(--shadow-lg)', borderRadius: '16px', background: '#FFFFFF' }}>
          
          {/* Header */}
          <div style={{ borderBottom: '2px solid #0F172A', paddingBottom: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge badge-emerald" style={{ marginBottom: '0.5rem' }}>Personalised Evaluation</span>
              <h1 style={{ fontSize: '2.2rem', color: '#0F172A', fontFamily: 'var(--font-serif)', marginTop: '0.25rem' }}>
                English Communication Assessment Report
              </h1>
              <p style={{ fontSize: '1.05rem', color: '#475569', marginTop: '0.25rem' }}>
                Client Name: <strong>{report.client_name}</strong> | Date: <strong>{report.assessment_date}</strong>
              </p>
            </div>

            <div style={{ background: '#0F172A', color: '#FFFFFF', padding: '1rem 1.5rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94A3B8', display: 'block' }}>Assessed Baseline Level</span>
              <strong style={{ fontSize: '1.25rem', color: '#C59B27' }}>{report.overall_level}</strong>
            </div>
          </div>

          {/* 8-Parameter Scores Visual breakdown */}
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BarChart3 className="text-gold" size={22} /> 8-Parameter Diagnostic Scores & Feedback
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
              {COMMUNICATION_PARAMETERS.map(param => {
                const item = parameterScores[param.id] || { score: 50, feedback: 'Pending detailed diagnostic' };
                const scoreVal = typeof item === 'object' ? item.score : Number(item);
                const feedbackText = typeof item === 'object' ? item.feedback : '';

                return (
                  <div key={param.id} style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <strong style={{ fontSize: '0.95rem', color: '#0F172A' }}>{param.name}</strong>
                      <span style={{ fontWeight: '700', fontSize: '0.95rem', color: scoreVal >= 70 ? '#059669' : scoreVal >= 50 ? '#D97706' : '#DC2626' }}>
                        {scoreVal}/100
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div style={{ width: '100%', height: '8px', background: '#E2E8F0', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.6rem' }}>
                      <div 
                        style={{ 
                          width: `${scoreVal}%`, 
                          height: '100%', 
                          background: scoreVal >= 70 ? '#059669' : scoreVal >= 50 ? '#D97706' : '#DC2626',
                          transition: 'width 0.5s ease'
                        }} 
                      />
                    </div>

                    <p style={{ fontSize: '0.875rem', color: '#475569', margin: 0 }}>
                      💬 <strong>Coach Feedback:</strong> {feedbackText}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strengths & Bottlenecks */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            
            <div style={{ background: '#ECFDF5', padding: '1.5rem', borderRadius: '8px', border: '1px solid #A7F3D0' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#065F46', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 size={20} /> Identified Key Strengths
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: '#047857' }}>
                {(report.strengths || []).map((st, i) => (
                  <li key={i}>• {st}</li>
                ))}
              </ul>
            </div>

            <div style={{ background: '#FEF2F2', padding: '1.5rem', borderRadius: '8px', border: '1px solid #FCA5A5' }}>
              <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#991B1B', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertTriangle size={20} /> Primary Bottlenecks & Friction
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: '#B91C1C' }}>
                {(report.weaknesses || []).map((w, i) => (
                  <li key={i}>• {w}</li>
                ))}
              </ul>
            </div>

          </div>

          {/* Custom Action Plan Roadmap */}
          <div style={{ background: '#F8FAFC', padding: '1.75rem', borderRadius: '8px', border: '1px solid #CBD5E1', marginBottom: '3rem' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F172A', marginBottom: '0.75rem' }}>
              🎯 Tailored 8-Week Action Roadmap Outline
            </h4>
            <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: '1.6', margin: 0 }}>
              {report.action_plan || 'Custom roadmap generated post discovery call.'}
            </p>
          </div>

          {/* Offer & Enrollment CTA */}
          <div style={{ background: '#0F172A', color: '#FFFFFF', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}>
            <span className="badge" style={{ background: 'rgba(197, 155, 39, 0.2)', color: '#FCD34D', borderColor: '#C59B27', marginBottom: '0.75rem' }}>
              Official Mentorship Offer
            </span>
            <h3 style={{ fontSize: '1.5rem', color: '#FFFFFF', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
              2-Month 1-on-1 Personalised Coaching Programme
            </h3>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#C59B27', margin: '0.75rem 0' }}>
              ₹{offeredPrice.toLocaleString('en-IN')}
            </div>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8', marginBottom: '1.5rem' }}>
              Includes 16+ live weekend 1-on-1 sessions, dynamic weekly workbooks, and continuous WhatsApp audio feedback.
            </p>

            <a 
              href={`https://wa.me/919876543210?text=${encodeURIComponent(`Hi Coach, I reviewed my assessment report (${report.id}). I am ready to enroll at ₹${offeredPrice}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold" 
              style={{ padding: '0.9rem 2.2rem', fontSize: '1.05rem', textDecoration: 'none', display: 'inline-flex' }}
            >
              <MessageSquare size={18} /> Confirm Enrollment with Coach
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
