import React, { useState, useEffect } from 'react';
import { 
  Users, CheckCircle2, Clock, ShieldCheck, FileText, 
  BarChart3, RefreshCw, Plus, Edit, Eye, DollarSign, Send, 
  ArrowLeft, X, Search, Filter, ArrowUpDown, LogOut, MessageSquare, Award 
} from 'lucide-react';
import { 
  getApplications, updateApplicationStatus, 
  saveAssessmentReport, saveWorkbook, PIPELINE_STATUSES, logoutCoach 
} from '../services/db';
import { COMMUNICATION_PARAMETERS } from '../constants/programmeData';

export default function AdminDashboard({ onNavigateToReport, onBackToHome, onLogout }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [statusFilter, setStatusFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [occupationFilter, setOccupationFilter] = useState('all');
  const [timelineFilter, setTimelineFilter] = useState('all');
  const [dayFilter, setDayFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Modal / Drawer States
  const [selectedApp, setSelectedApp] = useState(null);
  const [showDetailDrawer, setShowDetailDrawer] = useState(false);
  const [internalNotes, setInternalNotes] = useState('');

  // Assessment Generator Modal State
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);
  const [assessmentData, setAssessmentData] = useState({
    overall_level: 'Intermediate (B1+)',
    offered_price: 10000,
    strengths: 'Good listening retention, clear written communication',
    weaknesses: 'Hesitation under pressure, filler word usage',
    action_plan: 'Phase 1: Speech speed control & PREP framework practice. Phase 2: Mock interview simulations.',
    parameter_scores: COMMUNICATION_PARAMETERS.reduce((acc, p) => {
      acc[p.id] = { score: 65, feedback: `Diagnostic baseline for ${p.name}.` };
      return acc;
    }, {})
  });

  const loadData = async () => {
    setLoading(true);
    const data = await getApplications();
    setApplications(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (appId, newStatus) => {
    await updateApplicationStatus(appId, newStatus);
    await loadData();
    if (selectedApp && selectedApp.id === appId) {
      setSelectedApp(prev => ({ ...prev, status: newStatus }));
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedApp) return;
    await updateApplicationStatus(selectedApp.id, selectedApp.status, internalNotes);
    alert('Internal coach notes saved!');
    await loadData();
  };

  const openAppDetail = (app) => {
    setSelectedApp(app);
    setInternalNotes(app.notes || '');
    setShowDetailDrawer(true);
  };

  const openAssessmentGenerator = (app) => {
    setSelectedApp(app);
    setAssessmentData({
      client_name: app.full_name,
      application_id: app.id,
      overall_level: 'Intermediate (B1+)',
      offered_price: (app.budget_expectation || '').includes('5,000') ? 5000 : (app.budget_expectation || '').includes('6,000') ? 6000 : (app.budget_expectation || '').includes('8,000') ? 8000 : 10000,
      strengths: 'High motivation, strong listening comprehension',
      weaknesses: 'Spontaneous thought structuring, filler words',
      action_plan: 'Phase 1: PREP framework & speech rate control. Phase 2: Mock interview simulations.',
      parameter_scores: COMMUNICATION_PARAMETERS.reduce((acc, p) => {
        acc[p.id] = { score: 65, feedback: `Diagnostic baseline for ${p.name}.` };
        return acc;
      }, {})
    });
    setShowAssessmentModal(true);
  };

  const handleSaveReport = async () => {
    if (!selectedApp) return;
    const payload = {
      ...assessmentData,
      application_id: selectedApp.id,
      client_name: selectedApp.full_name,
      strengths: typeof assessmentData.strengths === 'string' ? assessmentData.strengths.split(',').map(s => s.trim()) : assessmentData.strengths,
      weaknesses: typeof assessmentData.weaknesses === 'string' ? assessmentData.weaknesses.split(',').map(w => w.trim()) : assessmentData.weaknesses,
    };
    const saved = await saveAssessmentReport(payload);
    alert(`Assessment report saved! Offered price set to ₹${saved.offered_price}.`);
    setShowAssessmentModal(false);
  };

  // Metrics Calculation
  const metrics = {
    total: applications.length,
    new: applications.filter(a => a.status === 'New').length,
    contacted: applications.filter(a => a.status === 'Contacted' || a.status === 'Reviewed').length,
    scheduled: applications.filter(a => a.status === 'Call Scheduled').length,
    completed: applications.filter(a => a.status === 'Call Completed').length,
    pendingPayment: applications.filter(a => a.status === 'Payment Pending').length,
    paid: applications.filter(a => a.status === 'Paid').length,
    active: applications.filter(a => a.status === 'Active' || a.status === 'Onboarding').length,
    lost: applications.filter(a => a.status === 'Lost').length,
  };

  // Filter Logic
  let filteredApps = applications.filter(app => {
    if (statusFilter !== 'all' && app.status !== statusFilter) return false;
    if (budgetFilter !== 'all' && !(app.budget_expectation || '').includes(budgetFilter)) return false;
    if (occupationFilter !== 'all' && app.occupation !== occupationFilter) return false;
    if (timelineFilter !== 'all' && app.joining_timeline !== timelineFilter) return false;
    if (dayFilter !== 'all' && !(app.preferred_days || []).includes(dayFilter)) return false;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchName = (app.full_name || '').toLowerCase().includes(q);
      const matchEmail = (app.email || '').toLowerCase().includes(q);
      const matchCity = (app.city || '').toLowerCase().includes(q);
      const matchPhone = (app.phone || '').toLowerCase().includes(q);
      return matchName || matchEmail || matchCity || matchPhone;
    }
    return true;
  });

  // Sorting Logic
  filteredApps.sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.created_at) - new Date(a.created_at);
    if (sortBy === 'oldest') return new Date(a.created_at) - new Date(b.created_at);
    if (sortBy === 'importance') return (b.importance_rating || 0) - (a.importance_rating || 0);
    if (sortBy === 'joining') {
      const timelineRank = { 'Immediately': 1, 'Within 7 days': 2, 'Within 2 weeks': 3, 'Within 30 days': 4, 'Just exploring for now': 5 };
      return (timelineRank[a.joining_timeline] || 9) - (timelineRank[b.joining_timeline] || 9);
    }
    return 0;
  });

  return (
    <div style={{ padding: '2rem 0 5rem 0', background: 'var(--bg-primary)', minHeight: '100vh' }}>
      <div className="container">
        
        {/* Header Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-teal" style={{ fontSize: '0.75rem' }}>Coach Admin CRM</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-teal)', fontWeight: '600' }}>● Live Portal Active</span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', color: 'var(--text-main)', marginTop: '0.2rem' }}>
              Applicant Pipeline & CRM Dashboard
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button onClick={loadData} className="btn btn-outline btn-sm">
              <RefreshCw size={15} /> Refresh
            </button>
            <button onClick={onBackToHome} className="btn btn-outline btn-sm">
              <ArrowLeft size={15} /> Website
            </button>
            <button onClick={onLogout} className="btn btn-amber btn-sm" style={{ background: '#C53030', borderColor: '#C53030' }}>
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>

        {/* SUMMARY METRICS CARDS BANNER */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Total</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)' }}>{metrics.total}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center', borderTop: '3px solid var(--accent-teal)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-teal)', fontWeight: '600', textTransform: 'uppercase' }}>New</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--accent-teal)' }}>{metrics.new}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Contacted</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)' }}>{metrics.contacted}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center', borderTop: '3px solid var(--accent-amber)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-amber)', fontWeight: '600', textTransform: 'uppercase' }}>Scheduled</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--accent-amber)' }}>{metrics.scheduled}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Calls Done</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)' }}>{metrics.completed}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center', borderTop: '3px solid var(--accent-amber)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-amber)', fontWeight: '600', textTransform: 'uppercase' }}>Pending Pay</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--accent-amber)' }}>{metrics.pendingPayment}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center', borderTop: '3px solid var(--accent-teal)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--accent-teal)', fontWeight: '600', textTransform: 'uppercase' }}>Paid</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--accent-teal)' }}>{metrics.paid}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center', borderTop: '3px solid var(--text-main)' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-main)', fontWeight: '600', textTransform: 'uppercase' }}>Active</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)' }}>{metrics.active}</div>
          </div>
          <div className="card" style={{ padding: '0.85rem', background: 'var(--bg-surface)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: '#C53030', fontWeight: '600', textTransform: 'uppercase' }}>Lost</span>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#C53030' }}>{metrics.lost}</div>
          </div>
        </div>

        {/* PIPELINE STATUS TABS */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1.25rem', width: '100%', WebkitOverflowScrolling: 'touch' }}>
          <button
            onClick={() => setStatusFilter('all')}
            className={`btn btn-sm ${statusFilter === 'all' ? 'btn-teal' : 'btn-outline'}`}
            style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
          >
            All Applicants ({applications.length})
          </button>
          {PIPELINE_STATUSES.map(st => {
            const count = applications.filter(a => a.status === st).length;
            const isSelected = statusFilter === st;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`btn btn-sm ${isSelected ? 'btn-teal' : 'btn-outline'}`}
                style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
              >
                {st} ({count})
              </button>
            );
          })}
        </div>

        {/* CONTROLS BAR (SEARCH, FILTERS, SORTING) */}
        <div style={{ background: 'var(--bg-surface)', padding: '1rem 1.25rem', borderRadius: '12px', border: '1px solid var(--border-light)', marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', justifyContent: 'space-between' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative', minWidth: '220px', flexGrow: 1 }}>
            <input
              type="text"
              placeholder="Search by name, email, city, or phone..."
              className="form-control"
              style={{ paddingLeft: '2.4rem', fontSize: '0.85rem' }}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          </div>

          {/* Filter Dropdowns */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', width: '100%', maxWidth: 'max-content' }}>
            
            <select
              className="form-control"
              style={{ width: 'auto', fontSize: '0.825rem', padding: '0.45rem 0.65rem' }}
              value={occupationFilter}
              onChange={e => setOccupationFilter(e.target.value)}
            >
              <option value="all">All Occupations</option>
              <option value="Working professional">Working professional</option>
              <option value="Student">Student</option>
              <option value="Job seeker">Job seeker</option>
              <option value="Entrepreneur">Entrepreneur</option>
            </select>

            <select
              className="form-control"
              style={{ width: 'auto', fontSize: '0.825rem', padding: '0.45rem 0.65rem' }}
              value={budgetFilter}
              onChange={e => setBudgetFilter(e.target.value)}
            >
              <option value="all">All Budgets</option>
              <option value="10,000">₹10,000 Standard</option>
              <option value="8,000">₹8,000–₹10,000</option>
              <option value="6,000">₹6,000–₹8,000</option>
              <option value="5,000">₹5,000–₹6,000</option>
              <option value="Below ₹5,000">Below ₹5,000</option>
            </select>

            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ArrowUpDown size={15} style={{ color: 'var(--text-muted)' }} />
              <select
                className="form-control"
                style={{ width: 'auto', fontSize: '0.825rem', padding: '0.45rem 0.65rem', fontWeight: '600' }}
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
                <option value="importance">Sort: Highest Importance</option>
                <option value="joining">Sort: Earliest Joining</option>
              </select>
            </div>

          </div>

        </div>

        {/* APPLICATION TABLE */}
        <div style={{ background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-light)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ overflowX: 'auto', width: '100%', WebkitOverflowScrolling: 'touch' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Applicant Name & City</th>
                  <th>Submitted</th>
                  <th>Occupation</th>
                  <th>Challenges & Priority</th>
                  <th>Budget Range</th>
                  <th>Timeline & Days</th>
                  <th>Decision Priority</th>
                  <th>Pipeline Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.length === 0 ? (
                  <tr>
                    <td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                      No applicants match the current filters.
                    </td>
                  </tr>
                ) : (
                  filteredApps.map(app => (
                    <tr key={app.id}>
                      <td>
                        <strong style={{ fontSize: '0.925rem', color: 'var(--text-main)', display: 'block' }}>{app.full_name}</strong>
                        <span style={{ fontSize: '0.785rem', color: 'var(--text-muted)' }}>{app.city || 'India'} • {app.phone}</span>
                      </td>

                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                        {new Date(app.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </td>

                      <td style={{ fontSize: '0.825rem' }}>
                        {app.occupation}
                      </td>

                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                          <span className="badge badge-teal" style={{ fontSize: '0.7rem', width: 'fit-content' }}>
                            Priority {app.importance_rating || 8}/10
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {(app.challenges || []).slice(0, 2).join(', ')}
                          </span>
                        </div>
                      </td>

                      <td style={{ fontSize: '0.825rem', fontWeight: '500' }}>
                        {app.budget_expectation}
                      </td>

                      <td style={{ fontSize: '0.785rem', color: 'var(--text-muted)' }}>
                        <strong style={{ color: 'var(--text-main)', display: 'block' }}>{app.joining_timeline || 'Immediately'}</strong>
                        <span>{(app.preferred_days || []).join(', ')}</span>
                      </td>

                      {/* Decision Support Score */}
                      <td>
                        <span 
                          className="badge" 
                          style={{ 
                            fontSize: '0.75rem', 
                            background: `${app.priority_badge_color}15`, 
                            color: app.priority_badge_color, 
                            borderColor: `${app.priority_badge_color}40` 
                          }}
                        >
                          {app.priority_tier} ({app.priority_score}/100)
                        </span>
                      </td>

                      {/* Interactive Pipeline Status Selector */}
                      <td>
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app.id, e.target.value)}
                          style={{ padding: '0.35rem 0.5rem', fontSize: '0.785rem', borderRadius: '6px', border: '1px solid var(--border-subtle)', background: 'var(--bg-surface)', fontWeight: '700', color: 'var(--text-main)' }}
                        >
                          {PIPELINE_STATUSES.map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>

                      <td>
                        <div style={{ display: 'flex', gap: '0.35rem' }}>
                          <button
                            onClick={() => openAppDetail(app)}
                            title="Full Profile & Private Notes"
                            className="btn btn-teal btn-sm"
                            style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
                          >
                            <Eye size={14} /> Profile
                          </button>

                          <button
                            onClick={() => openAssessmentGenerator(app)}
                            title="Report & Offer Generator"
                            className="btn btn-outline btn-sm"
                            style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
                          >
                            <FileText size={14} /> Offer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* FULL APPLICANT PROFILE DRAWER/MODAL */}
        {showDetailDrawer && selectedApp && (
          <div className="modal-overlay" onClick={() => setShowDetailDrawer(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '820px' }}>
              
              <div className="modal-header-padding" style={{ borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-teal" style={{ fontSize: '0.75rem' }}>Applicant Profile</span>
                    <span className="badge" style={{ background: `${selectedApp.priority_badge_color}15`, color: selectedApp.priority_badge_color, fontSize: '0.75rem' }}>
                      Priority: {selectedApp.priority_tier} ({selectedApp.priority_score}/100)
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)', marginTop: '0.25rem' }}>
                    {selectedApp.full_name} ({selectedApp.city || 'India'})
                  </h3>
                </div>
                <button onClick={() => setShowDetailDrawer(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={22} /></button>
              </div>

              <div className="modal-body-padding" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--bg-primary)' }}>
                
                {/* Status & Pipeline Bar */}
                <div style={{ background: 'var(--bg-sage)', padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', display: 'block' }}>Current Stage</span>
                    <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>{selectedApp.status}</strong>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Change Stage:</span>
                    <select
                      value={selectedApp.status}
                      onChange={(e) => handleStatusChange(selectedApp.id, e.target.value)}
                      className="form-control"
                      style={{ width: 'auto', padding: '0.4rem 0.75rem', fontWeight: '700' }}
                    >
                      {PIPELINE_STATUSES.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Contact & Meta info */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.85rem', background: 'var(--bg-surface)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.875rem' }}>
                  <div><strong>Email:</strong> {selectedApp.email}</div>
                  <div><strong>WhatsApp/Phone:</strong> {selectedApp.phone}</div>
                  <div><strong>Occupation:</strong> {selectedApp.occupation}</div>
                  <div><strong>City:</strong> {selectedApp.city || 'N/A'}</div>
                  <div><strong>Timezone:</strong> India Standard Time (IST)</div>
                  <div><strong>Submitted On:</strong> {new Date(selectedApp.created_at).toLocaleString('en-IN')}</div>
                  <div><strong>Importance Rating:</strong> {selectedApp.importance_rating || 8}/10</div>
                </div>

                {/* Communication Challenges */}
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                    Selected Challenges:
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {(selectedApp.challenges || []).map((ch, i) => (
                      <span key={i} className="badge badge-teal" style={{ fontSize: '0.75rem' }}>{ch}</span>
                    ))}
                  </div>
                </div>

                {/* Detailed Answers */}
                <div style={{ background: 'var(--bg-surface)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <strong style={{ fontSize: '0.875rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.25rem' }}>
                      💬 Biggest Communication Struggle:
                    </strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.6' }}>
                      "{selectedApp.biggest_struggle || 'N/A'}"
                    </p>
                  </div>

                  <div>
                    <strong style={{ fontSize: '0.875rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.25rem' }}>
                      🎯 Motivation & 2-Month Confident Outcome:
                    </strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', lineHeight: '1.6' }}>
                      <strong>Why Now:</strong> "{selectedApp.why_improve || 'N/A'}"
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.6' }}>
                      <strong>Goal After 2 Months:</strong> "{selectedApp.goal_2_months || 'N/A'}"
                    </p>
                  </div>

                  <div>
                    <strong style={{ fontSize: '0.875rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.25rem' }}>
                      💡 Why They Believe This Programme Is Right For Them:
                    </strong>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.6' }}>
                      "{selectedApp.why_right_fit || 'N/A'}"
                    </p>
                  </div>
                </div>

                {/* Schedule & Budget Details */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                  <div style={{ background: 'var(--bg-sage)', padding: '1.15rem', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.35rem' }}>
                      Budget Expectation:
                    </strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--accent-teal)', fontWeight: '700' }}>
                      {selectedApp.budget_expectation}
                    </span>
                  </div>

                  <div style={{ background: 'var(--bg-sage)', padding: '1.15rem', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'block', marginBottom: '0.35rem' }}>
                      Desired Joining Timeline:
                    </strong>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: '700' }}>
                      {selectedApp.joining_timeline || 'Immediately'}
                    </span>
                  </div>
                </div>

                {/* Private Internal Coach Notes Editor */}
                <div style={{ background: 'var(--accent-amber-light)', padding: '1.15rem', borderRadius: '8px', border: '1px solid var(--border-amber)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <label className="form-label" style={{ color: '#92400E', margin: 0 }}>
                      🔒 Private Internal Coach Notes
                    </label>
                    <button onClick={handleSaveNotes} className="btn btn-amber btn-sm" style={{ padding: '0.35rem 0.85rem' }}>
                      Save Notes
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Add private coach notes regarding discovery call observations..."
                    className="form-control"
                    style={{ background: 'var(--bg-surface)' }}
                    value={internalNotes}
                    onChange={e => setInternalNotes(e.target.value)}
                  />
                </div>

                {/* Action Buttons Row */}
                <div className="modal-action-row">
                  <button onClick={() => setShowDetailDrawer(false)} className="btn btn-outline">Close Profile</button>
                  <button 
                    onClick={() => { setShowDetailDrawer(false); openAssessmentGenerator(selectedApp); }} 
                    className="btn btn-amber"
                  >
                    Generate Report & Offer Price
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* ASSESSMENT REPORT GENERATOR MODAL */}
        {showAssessmentModal && (
          <div className="modal-overlay" onClick={() => setShowAssessmentModal(false)}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '780px' }}>
              
              <div className="modal-header-padding" style={{ borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-main)' }}>
                  Generate 8-Parameter Assessment & Offer for {selectedApp?.full_name}
                </h3>
                <button onClick={() => setShowAssessmentModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={22} /></button>
              </div>

              <div className="modal-body-padding" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'var(--bg-primary)' }}>
                
                {/* Responsive Form Grid */}
                <div className="modal-form-grid">
                  <div className="form-group">
                    <label className="form-label">Assessed Overall Level</label>
                    <select
                      className="form-control"
                      value={assessmentData.overall_level}
                      onChange={e => setAssessmentData({ ...assessmentData, overall_level: e.target.value })}
                    >
                      <option value="Beginner (A2)">Beginner (A2)</option>
                      <option value="Intermediate (B1+)">Intermediate (B1+)</option>
                      <option value="Upper-Intermediate (B2)">Upper-Intermediate (B2)</option>
                      <option value="Advanced (C1)">Advanced (C1)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Offered Investment Price (₹5,000 – ₹10,000)</label>
                    <select
                      className="form-control"
                      value={assessmentData.offered_price}
                      onChange={e => setAssessmentData({ ...assessmentData, offered_price: Number(e.target.value) })}
                    >
                      <option value={10000}>₹10,000 (Standard Offer)</option>
                      <option value={8000}>₹8,000 (Scholarship Tier)</option>
                      <option value={6000}>₹6,000 (Flexible Tier)</option>
                      <option value={5000}>₹5,000 (Lowest Intended Price)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Key Strengths (Comma separated)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={Array.isArray(assessmentData.strengths) ? assessmentData.strengths.join(', ') : assessmentData.strengths}
                    onChange={e => setAssessmentData({ ...assessmentData, strengths: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Primary Bottlenecks (Comma separated)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={Array.isArray(assessmentData.weaknesses) ? assessmentData.weaknesses.join(', ') : assessmentData.weaknesses}
                    onChange={e => setAssessmentData({ ...assessmentData, weaknesses: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">8-Week Custom Action Roadmap Plan</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    value={assessmentData.action_plan}
                    onChange={e => setAssessmentData({ ...assessmentData, action_plan: e.target.value })}
                  />
                </div>

                {/* Action Buttons Row */}
                <div className="modal-action-row">
                  <button onClick={() => setShowAssessmentModal(false)} className="btn btn-outline">Cancel</button>
                  <button onClick={handleSaveReport} className="btn btn-amber">
                    Save Report & Set Offer
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
