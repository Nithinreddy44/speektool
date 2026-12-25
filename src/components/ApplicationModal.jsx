import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { submitApplication } from '../services/db';

const STEP_TITLES = [
  'About You',
  'Communication',
  'Goals',
  'Availability',
  'Investment',
  'Final Details'
];

const CHALLENGE_OPTIONS = [
  'Speaking confidently',
  'Understanding English but struggling to speak',
  'Translating mentally before speaking',
  'Vocabulary & word retrieval',
  'Spoken grammar accuracy',
  'Structuring interview answers',
  'Workplace presentations & meetings',
  'Professional conversations',
  'Handling unscripted Q&A',
  'Other'
];

const DISPLAY_TIMEZONE_OPTIONS = [
  { label: 'India Standard Time (IST)', value: 'Asia/Kolkata' },
  { label: 'Gulf Standard Time (GST)', value: 'Asia/Dubai' },
  { label: 'Greenwich Mean Time / BST', value: 'Europe/London' },
  { label: 'Eastern Standard Time (EST)', value: 'America/New_York' },
  { label: 'Pacific Standard Time (PST)', value: 'America/Los_Angeles' },
  { label: 'Other', value: 'Other' }
];

export default function ApplicationModal({ isOpen, onClose, onSuccessSubmitted }) {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: About You
    full_name: '',
    email: '',
    phone: '',
    city: '',
    occupation: 'Working professional',

    // Step 2: Communication
    challenges: ['Speaking confidently', 'Translating mentally before speaking'],
    biggest_struggle: '',

    // Step 3: Goals
    why_improve: '',
    goal_2_months: '',
    importance_rating: 8,

    // Step 4: Availability
    preferred_days: ['Saturday', 'Sunday'],
    day_time_slots: {
      Saturday: ['Morning'],
      Sunday: ['Evening'],
      Monday: []
    },
    timezone: 'Asia/Kolkata',

    // Step 5: Investment
    budget_expectation: '₹10,000 — current offer (₹5,000/month × 2 months)',

    // Step 6: Final Details
    joining_timeline: 'Immediately',
    why_right_fit: '',
    consent_agreed: false,
  });

  if (!isOpen) return null;

  const handleChallengeToggle = (opt) => {
    setFormData(prev => {
      const current = prev.challenges || [];
      const updated = current.includes(opt)
        ? current.filter(c => c !== opt)
        : [...current, opt];
      return { ...prev, challenges: updated };
    });
  };

  const handleDayToggle = (day) => {
    setFormData(prev => {
      const currentDays = prev.preferred_days || [];
      const updatedDays = currentDays.includes(day)
        ? currentDays.filter(d => d !== day)
        : [...currentDays, day];
      return { ...prev, preferred_days: updatedDays };
    });
  };

  const handleSlotToggle = (day, slot) => {
    setFormData(prev => {
      const currentSlots = (prev.day_time_slots && prev.day_time_slots[day]) || [];
      const updatedSlots = currentSlots.includes(slot)
        ? currentSlots.filter(s => s !== slot)
        : [...currentSlots, slot];
      return {
        ...prev,
        day_time_slots: {
          ...prev.day_time_slots,
          [day]: updatedSlots
        }
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!formData.consent_agreed) {
      alert('Please check the consent box to submit your application.');
      return;
    }
    setSubmitting(true);

    try {
      const result = await submitApplication(formData);
      onSuccessSubmitted(result);
    } catch (err) {
      console.error('Application submission error:', err);
      alert('There was an issue submitting your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '780px' }}>
        
        {/* Header */}
        <div style={{ padding: '1.25rem 2rem', borderBottom: '1px solid var(--border-light)', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-teal" style={{ fontSize: '0.75rem' }}>Programme Application</span>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)', marginTop: '0.15rem' }}>
              Step {step} of 6 — {STEP_TITLES[step - 1]}
            </h3>
          </div>

          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.5rem' }}>
            <X size={22} />
          </button>
        </div>

        {/* Progress Indicator Bar */}
        <div style={{ background: 'var(--bg-sage)', borderBottom: '1px solid var(--border-light)', padding: '0.65rem 1.5rem', display: 'flex', justifyContent: 'space-between', gap: '0.5rem', overflowX: 'auto' }}>
          {STEP_TITLES.map((title, idx) => {
            const stepNum = idx + 1;
            const isActive = step === stepNum;
            const isCompleted = step > stepNum;

            return (
              <div 
                key={idx}
                onClick={() => { if (isCompleted) setStep(stepNum); }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.4rem', 
                  fontSize: '0.8rem', 
                  fontWeight: isActive ? '700' : '500', 
                  color: isActive ? 'var(--accent-teal)' : isCompleted ? 'var(--accent-amber)' : 'var(--text-light)',
                  cursor: isCompleted ? 'pointer' : 'default',
                  whiteSpace: 'nowrap'
                }}
              >
                <div style={{ 
                  width: 22, 
                  height: 22, 
                  borderRadius: '50%', 
                  background: isActive ? 'var(--accent-teal)' : isCompleted ? 'var(--accent-amber)' : 'var(--border-subtle)', 
                  color: '#FFFFFF', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  lineHeight: 1,
                  flexShrink: 0
                }}>
                  {isCompleted ? '✓' : stepNum}
                </div>
                <span>{title}</span>
              </div>
            );
          })}
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} style={{ padding: '2rem', background: 'var(--bg-primary)' }}>
          
          {/* STEP 1: ABOUT YOU */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rohan Sharma"
                  className="form-control"
                  value={formData.full_name}
                  onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="rohan@example.com"
                    className="form-control"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">WhatsApp / Contact Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="form-control"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bengaluru, Pune, Delhi NCR"
                    className="form-control"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Current Occupation *</label>
                  <select
                    className="form-control"
                    value={formData.occupation}
                    onChange={e => setFormData({ ...formData, occupation: e.target.value })}
                  >
                    <option value="Working professional">Working professional</option>
                    <option value="Student">Student</option>
                    <option value="Job seeker">Job seeker</option>
                    <option value="Entrepreneur">Entrepreneur</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  disabled={!formData.full_name || !formData.email || !formData.phone || !formData.city}
                  onClick={() => setStep(2)}
                  className="btn btn-amber"
                >
                  Next: Communication <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: COMMUNICATION */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>
                  What is your biggest communication challenge right now? (Select all that apply) *
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.65rem' }}>
                  {CHALLENGE_OPTIONS.map(opt => {
                    const isChecked = (formData.challenges || []).includes(opt);
                    return (
                      <label 
                        key={opt}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '0.6rem', 
                          padding: '0.6rem 0.85rem', 
                          background: isChecked ? 'var(--bg-sage)' : 'var(--bg-surface)', 
                          border: `1px solid ${isChecked ? 'var(--accent-teal)' : 'var(--border-light)'}`, 
                          borderRadius: '6px', 
                          fontSize: '0.875rem',
                          cursor: 'pointer',
                          fontWeight: isChecked ? '600' : '400'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleChallengeToggle(opt)}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Tell me about the communication situation you struggle with the most. *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="e.g. When foreign clients ask unscripted questions in Scrum meetings, or during senior management updates..."
                  className="form-control"
                  value={formData.biggest_struggle}
                  onChange={e => setFormData({ ...formData, biggest_struggle: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                <button type="button" onClick={() => setStep(1)} className="btn btn-outline">
                  <ArrowLeft size={18} /> Back
                </button>
                <button 
                  type="button" 
                  disabled={!formData.biggest_struggle || formData.challenges.length === 0}
                  onClick={() => setStep(3)} 
                  className="btn btn-amber"
                >
                  Next: Goals <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: GOALS */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">
                  Why do you want to improve your communication skills right now? *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Preparing for upcoming interviews, lead roles, campus placements, or expanding workplace responsibilities..."
                  className="form-control"
                  value={formData.why_improve}
                  onChange={e => setFormData({ ...formData, why_improve: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  What would you like to be able to do confidently after 2 months? *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. Structure my meeting responses cleanly without freezing or overusing filler words..."
                  className="form-control"
                  value={formData.goal_2_months}
                  onChange={e => setFormData({ ...formData, goal_2_months: e.target.value })}
                />
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="form-label">
                    How important is improving your communication right now? (1 = Low, 10 = Critical Priority) *
                  </label>
                  <strong style={{ fontSize: '1.1rem', color: 'var(--accent-amber)' }}>{formData.importance_rating}/10</strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.importance_rating}
                  onChange={e => setFormData({ ...formData, importance_rating: Number(e.target.value) })}
                  style={{ accentColor: 'var(--accent-teal)', cursor: 'pointer', width: '100%', margin: '0.75rem 0' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                  <span>1 (Exploring)</span>
                  <span>5 (Moderate)</span>
                  <span>10 (Top Career Priority)</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                <button type="button" onClick={() => setStep(2)} className="btn btn-outline">
                  <ArrowLeft size={18} /> Back
                </button>
                <button 
                  type="button" 
                  disabled={!formData.why_improve || !formData.goal_2_months}
                  onClick={() => setStep(4)} 
                  className="btn btn-amber"
                >
                  Next: Availability <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: AVAILABILITY */}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ background: 'var(--bg-sage)', padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid var(--border-light)', fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                💡 <strong>Schedule Note:</strong> Sessions are one-on-one and normally conducted on Saturday and Sunday. Monday may be available as an optional additional day depending on requirements.
              </div>

              <div>
                <label className="form-label" style={{ marginBottom: '0.75rem', display: 'block' }}>
                  Which days can you attend? (Select preferred days & time windows) *
                </label>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {['Saturday', 'Sunday', 'Monday'].map(day => {
                    const isDaySelected = (formData.preferred_days || []).includes(day);
                    const slots = (formData.day_time_slots && formData.day_time_slots[day]) || [];

                    return (
                      <div key={day} style={{ background: isDaySelected ? 'var(--bg-surface)' : 'var(--bg-sage)', border: `1px solid ${isDaySelected ? 'var(--accent-teal)' : 'var(--border-light)'}`, padding: '1rem', borderRadius: '8px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontWeight: '700', color: 'var(--text-main)', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={isDaySelected}
                            onChange={() => handleDayToggle(day)}
                          />
                          <span>{day} {day === 'Monday' ? '(Optional)' : '(Standard)'}</span>
                        </label>

                        {isDaySelected && (
                          <div style={{ marginTop: '0.75rem', paddingLeft: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                            {['Morning', 'Afternoon', 'Evening', 'Other'].map(slot => {
                              const isSlotChecked = slots.includes(slot);
                              return (
                                <button
                                  key={slot}
                                  type="button"
                                  onClick={() => handleSlotToggle(day, slot)}
                                  className={`btn btn-sm ${isSlotChecked ? 'btn-teal' : 'btn-outline'}`}
                                  style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                                >
                                  {isSlotChecked && '✓ '} {slot}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Timezone *</label>
                <select
                  className="form-control"
                  value={formData.timezone}
                  onChange={e => setFormData({ ...formData, timezone: e.target.value })}
                >
                  {DISPLAY_TIMEZONE_OPTIONS.map(tz => (
                    <option key={tz.value} value={tz.value}>{tz.label}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                <button type="button" onClick={() => setStep(3)} className="btn btn-outline">
                  <ArrowLeft size={18} /> Back
                </button>
                <button 
                  type="button" 
                  disabled={formData.preferred_days.length === 0}
                  onClick={() => setStep(5)} 
                  className="btn btn-amber"
                >
                  Next: Investment <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: INVESTMENT */}
          {step === 5 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ background: 'var(--bg-sage)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: '700', marginBottom: '0.5rem' }}>
                  Current Programme Offer: <strong>₹10,000 Total</strong> (<strong>₹5,000/month × 2 months</strong>). Usual price: <s style={{ color: 'var(--text-muted)' }}>₹16,000</s> (Save ₹6,000 / 37.5% OFF).
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                  We evaluate applications based on commitment and goal alignment. Select the option that best describes your budget.
                </p>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ marginBottom: '0.75rem', display: 'block' }}>
                  Which best describes your current budget? *
                </label>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {[
                    '₹10,000 — current offer (₹5,000/month × 2 months)',
                    '₹8,000–₹10,000',
                    '₹6,000–₹8,000',
                    '₹5,000–₹6,000',
                    'Below ₹5,000',
                    'I\'d like to understand the programme first'
                  ].map(opt => (
                    <label 
                      key={opt}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        padding: '0.85rem 1rem', 
                        background: formData.budget_expectation === opt ? 'var(--bg-sage)' : 'var(--bg-surface)', 
                        border: `1px solid ${formData.budget_expectation === opt ? 'var(--accent-teal)' : 'var(--border-light)'}`, 
                        borderRadius: '6px', 
                        cursor: 'pointer',
                        fontWeight: formData.budget_expectation === opt ? '600' : '400',
                        fontSize: '0.9rem'
                      }}
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={opt}
                        checked={formData.budget_expectation === opt}
                        onChange={e => setFormData({ ...formData, budget_expectation: e.target.value })}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                <button type="button" onClick={() => setStep(4)} className="btn btn-outline">
                  <ArrowLeft size={18} /> Back
                </button>
                <button type="button" onClick={() => setStep(6)} className="btn btn-amber">
                  Next: Final Details <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: FINAL DETAILS */}
          {step === 6 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">
                  If selected, when would you ideally like to start? *
                </label>
                <select
                  className="form-control"
                  value={formData.joining_timeline}
                  onChange={e => setFormData({ ...formData, joining_timeline: e.target.value })}
                >
                  <option value="Immediately">Immediately</option>
                  <option value="Within 7 days">Within 7 days</option>
                  <option value="Within 2 weeks">Within 2 weeks</option>
                  <option value="Within 30 days">Within 30 days</option>
                  <option value="Just exploring for now">Just exploring for now</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Why do you think this programme is the right fit for you? *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="e.g. I prefer 1-on-1 personalized feedback over generic group classes, and want to focus on my specific speaking friction points..."
                  className="form-control"
                  value={formData.why_right_fit}
                  onChange={e => setFormData({ ...formData, why_right_fit: e.target.value })}
                />
              </div>

              <div style={{ background: 'var(--bg-sage)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', cursor: 'pointer', fontSize: '0.875rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                  <input
                    type="checkbox"
                    required
                    style={{ marginTop: '0.2rem' }}
                    checked={formData.consent_agreed}
                    onChange={e => setFormData({ ...formData, consent_agreed: e.target.checked })}
                  />
                  <span>
                    I confirm that the information provided is accurate and I agree to be contacted regarding the programme via WhatsApp, phone, or email.
                  </span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                <button type="button" onClick={() => setStep(5)} className="btn btn-outline">
                  <ArrowLeft size={18} /> Back
                </button>

                <button 
                  type="submit" 
                  disabled={submitting || !formData.consent_agreed || !formData.why_right_fit} 
                  className="btn btn-amber" 
                  style={{ padding: '0.95rem 2.2rem', fontSize: '1.05rem' }}
                >
                  {submitting ? 'Submitting Application...' : 'Submit Application'} <Sparkles size={18} />
                </button>
              </div>
            </div>
          )}

        </form>

      </div>
    </div>
  );
}
