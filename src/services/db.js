import { supabase, isSupabaseConfigured } from './supabaseClient';
import { calculateLeadPriority } from './qualification';

const LOCAL_STORAGE_APPS_KEY = 'speakskool_applications_v1';
const LOCAL_STORAGE_REPORTS_KEY = 'speakskool_reports_v1';
const LOCAL_STORAGE_WORKBOOKS_KEY = 'speakskool_workbooks_v1';
const LOCAL_STORAGE_AUTH_KEY = 'speakskool_coach_auth_session';

export const PIPELINE_STATUSES = [
  'New',
  'Reviewed',
  'Contacted',
  'Call Scheduled',
  'Call Completed',
  'Payment Pending',
  'Paid',
  'Onboarding',
  'Active',
  'Completed',
  'Lost'
];

// Rich Seed Data representing realistic CRM applicant lifecycle
const INITIAL_SEED_APPLICATIONS = [
  {
    id: 'app-seed-001',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
    full_name: 'Aarav Mehta',
    email: 'aarav.m@example.com',
    phone: '+91 98765 43210',
    city: 'Bengaluru',
    occupation: 'Working professional',
    challenges: ['Speaking confidently', 'Translating mentally before speaking', 'Presentations'],
    biggest_struggle: 'I freeze during unscripted Q&A rounds with foreign clients in sprint reviews.',
    why_improve: 'Up for promotion to Tech Lead and need to articulate project decisions clearly.',
    goal_2_months: 'Confidently lead client calls without hesitating or translating mentally.',
    importance_rating: 9,
    preferred_days: ['Saturday', 'Sunday'],
    day_time_slots: { Saturday: ['Morning', 'Evening'], Sunday: ['Evening'] },
    timezone: 'Asia/Kolkata',
    budget_expectation: '₹10,000 — comfortable with the standard investment (₹5,000/month × 2 months)',
    joining_timeline: 'Immediately',
    why_right_fit: 'I need 1-on-1 focus rather than a group batch because my work scenarios are specific.',
    consent_agreed: true,
    status: 'Call Scheduled',
    notes: 'Discovery call booked for Saturday 11 AM. Very high intent.',
    utm_source: 'instagram',
    utm_medium: 'bio_link',
    utm_campaign: 'sept_cohort'
  },
  {
    id: 'app-seed-002',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    full_name: 'Priyanka Sen',
    email: 'priyanka.sen@example.com',
    phone: '+91 91234 56789',
    city: 'Pune',
    occupation: 'Student',
    challenges: ['Understanding English but struggling to speak', 'Interviews', 'Spontaneous conversations'],
    biggest_struggle: 'Campus placement GDs and HR interview rounds.',
    why_improve: 'Targeting top management consulting firm interviews in October.',
    goal_2_months: 'Express structured answers effortlessly during stress interviews.',
    importance_rating: 10,
    preferred_days: ['Saturday', 'Sunday', 'Monday'],
    day_time_slots: { Saturday: ['Morning'], Sunday: ['Morning'], Monday: ['Evening'] },
    timezone: 'Asia/Kolkata',
    budget_expectation: '₹8,000–₹10,000',
    joining_timeline: 'Within 7 days',
    why_right_fit: 'Dedicated weekend coaching suits my final semester timetable.',
    consent_agreed: true,
    status: 'Paid',
    notes: 'Offered ₹10,000 standard slot. Payment received.',
    utm_source: 'linkedin',
    utm_medium: 'post',
    utm_campaign: 'interview_prep'
  },
  {
    id: 'app-seed-003',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    full_name: 'Vikram Nair',
    email: 'vikram.nair@example.com',
    phone: '+91 99887 76655',
    city: 'Mumbai',
    occupation: 'Working professional',
    challenges: ['Vocabulary', 'Grammar while speaking', 'Professional conversations'],
    biggest_struggle: 'Drafting emails and speaking forcefully in client negotiation calls.',
    why_improve: 'Transitioning from regional sales to global client accounts.',
    goal_2_months: 'Speak with executive vocabulary and zero filler words.',
    importance_rating: 8,
    preferred_days: ['Saturday', 'Sunday'],
    day_time_slots: { Saturday: ['Evening'], Sunday: ['Evening'] },
    timezone: 'Asia/Kolkata',
    budget_expectation: '₹10,000 — comfortable with the standard investment (₹5,000/month × 2 months)',
    joining_timeline: 'Immediately',
    why_right_fit: 'Needs customized work email audits alongside speech coaching.',
    consent_agreed: true,
    status: 'Active',
    notes: 'Enrolled in Cohort A. Week 2 workbook assigned.',
    utm_source: 'instagram',
    utm_medium: 'ad_reel',
    utm_campaign: 'executive_comm'
  },
  {
    id: 'app-seed-004',
    created_at: new Date(Date.now() - 86400000 * 0.5).toISOString(),
    full_name: 'Ananya Deshmukh',
    email: 'ananya.d@example.com',
    phone: '+91 98111 22233',
    city: 'Hyderabad',
    occupation: 'Job seeker',
    challenges: ['Speaking confidently', 'Grammar while speaking'],
    biggest_struggle: 'Translating Marathi thoughts to English before speaking.',
    why_improve: 'Preparing for MNC software engineer interviews.',
    goal_2_months: 'Speak without hesitation or internal translation.',
    importance_rating: 9,
    preferred_days: ['Saturday', 'Sunday'],
    day_time_slots: { Saturday: ['Afternoon'], Sunday: ['Afternoon'] },
    timezone: 'Asia/Kolkata',
    budget_expectation: '₹8,000–₹10,000',
    joining_timeline: 'Immediately',
    why_right_fit: 'Looking for 1-on-1 focus to eliminate mother tongue influence.',
    consent_agreed: true,
    status: 'New',
    notes: '',
    utm_source: 'instagram',
    utm_medium: 'organic',
    utm_campaign: 'bio_link'
  }
];

const INITIAL_SEED_REPORTS = [
  {
    id: 'rep-seed-001',
    application_id: 'app-seed-001',
    client_name: 'Aarav Mehta',
    assessment_date: new Date().toISOString().split('T')[0],
    overall_level: 'Intermediate (B1+)',
    parameter_scores: {
      'param-1': { score: 65, feedback: 'Minor pauses when searching for words. Speech pace control is improving.' },
      'param-2': { score: 78, feedback: 'Strong tense awareness, occasional slip on prepositions during speed rounds.' },
      'param-3': { score: 60, feedback: 'Word pronunciation is clear, sound stress can be improved.' },
      'param-4': { score: 50, feedback: 'Good comprehension. Work vocabulary can be enriched for meetings.' },
      'param-5': { score: 82, feedback: 'Thoughts are structured well in writing. Spontaneous response structure needs practice.' },
      'param-6': { score: 45, feedback: 'Confidence drops during unscripted Q&A with senior managers.' },
      'param-7': { score: 90, feedback: 'Clear, well-formatted email and Slack message writing.' },
      'param-8': { score: 40, feedback: 'Good listening retention across different accents.' },
    },
    strengths: ['High listening comprehension', 'Solid written email foundation', 'Determined commitment'],
    weaknesses: ['Spontaneous speech hesitation', 'Filler word repetition under pressure', 'Vocabulary range'],
    action_plan: 'Phase 1: Speech speed control & thought structuring. Phase 2: High-stakes mock meeting simulations.',
    offered_price: 10000,
  }
];

const INITIAL_SEED_WORKBOOKS = [
  {
    id: 'wb-seed-001',
    application_id: 'app-seed-003',
    week_number: 2,
    title: 'Week 2: Real-Time Grammar & Executive Vocabulary',
    focus_areas: ['Replacing basic verbs with corporate action verbs', 'Tense consistency during rapid Q&A'],
    exercises: [
      { id: 'ex-1', title: 'Work Email Rewrite Drill', prompt: 'Rewrite 3 of your recent work emails using assertive phrasing.' }
    ],
    status: 'assigned',
    feedback_from_coach: 'Strong progress on week 1 audio. Focus on eliminating "actually" in week 2.'
  }
];

function getLocalStorage(key, defaultData) {
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      localStorage.setItem(key, JSON.stringify(defaultData));
      return defaultData;
    }
    return JSON.parse(item);
  } catch (err) {
    console.error('LocalStorage read error:', err);
    return defaultData;
  }
}

function setLocalStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('LocalStorage write error:', err);
  }
}

function getUtmParameters() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    return {
      utm_source: urlParams.get('utm_source') || 'instagram',
      utm_medium: urlParams.get('utm_medium') || 'organic',
      utm_campaign: urlParams.get('utm_campaign') || 'bio_link',
    };
  } catch (e) {
    return { utm_source: 'direct', utm_medium: 'web', utm_campaign: 'none' };
  }
}

// ----------------------------------------------------
// AUTHENTICATION HELPERS
// ----------------------------------------------------

export function loginCoachPasscode(passcode) {
  // Configurable coach passcode (default: 'coach123' or custom env variable)
  const expectedPasscode = import.meta.env.VITE_COACH_ADMIN_PASSCODE || 'coach123';
  if (passcode === expectedPasscode) {
    const session = {
      authenticated: true,
      user: 'Coach Admin',
      loggedInAt: new Date().toISOString(),
    };
    setLocalStorage(LOCAL_STORAGE_AUTH_KEY, session);
    return { success: true };
  }
  return { success: false, error: 'Invalid Passcode. Default passcode is coach123.' };
}

export function logoutCoach() {
  localStorage.removeItem(LOCAL_STORAGE_AUTH_KEY);
}

export function isCoachAuthenticated() {
  const session = getLocalStorage(LOCAL_STORAGE_AUTH_KEY, null);
  return Boolean(session && session.authenticated);
}

// ----------------------------------------------------
// DB PUBLIC APIS
// ----------------------------------------------------

export async function submitApplication(formData) {
  const priorityEval = calculateLeadPriority(formData);
  const utmParams = getUtmParameters();
  
  const applicationPayload = {
    id: 'app-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    created_at: new Date().toISOString(),
    ...formData,
    ...utmParams,
    priority_score: priorityEval.score,
    priority_tier: priorityEval.priorityTier,
    status: 'New',
    notes: '',
  };

  // Try Supabase if configured
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('applications')
        .insert([applicationPayload])
        .select()
        .single();

      if (!error && data) {
        return { data, priorityEval };
      }
      console.warn('Supabase insert failed, falling back to LocalStorage:', error);
    } catch (e) {
      console.warn('Supabase error, using local fallback:', e);
    }
  }

  // LocalStorage Fallback
  const currentApps = getLocalStorage(LOCAL_STORAGE_APPS_KEY, INITIAL_SEED_APPLICATIONS);
  const updatedApps = [applicationPayload, ...currentApps];
  setLocalStorage(LOCAL_STORAGE_APPS_KEY, updatedApps);

  return { data: applicationPayload, priorityEval };
}

export async function getApplications() {
  let rawApps = [];
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) rawApps = data;
    } catch (e) {
      console.warn('Supabase fetch failed, fallback to local:', e);
    }
  }
  
  if (rawApps.length === 0) {
    rawApps = getLocalStorage(LOCAL_STORAGE_APPS_KEY, INITIAL_SEED_APPLICATIONS);
  }

  // Enrich with dynamic internal priority scores for decision support
  return rawApps.map(app => {
    const pEval = calculateLeadPriority(app);
    return {
      ...app,
      priority_score: app.priority_score || pEval.score,
      priority_tier: app.priority_tier || pEval.priorityTier,
      priority_badge_color: pEval.badgeColor,
    };
  });
}

export async function updateApplicationStatus(id, newStatus, notes = '') {
  if (isSupabaseConfigured && supabase) {
    try {
      const updatePayload = { status: newStatus };
      if (notes !== undefined && notes !== null) updatePayload.notes = notes;
      
      const { error } = await supabase
        .from('applications')
        .update(updatePayload)
        .eq('id', id);

      if (!error) return true;
    } catch (e) {
      console.warn('Supabase update failed:', e);
    }
  }

  const currentApps = getLocalStorage(LOCAL_STORAGE_APPS_KEY, INITIAL_SEED_APPLICATIONS);
  const updated = currentApps.map(app => {
    if (app.id === id) {
      return { 
        ...app, 
        status: newStatus, 
        notes: notes !== undefined && notes !== null && notes !== '' ? notes : app.notes 
      };
    }
    return app;
  });
  setLocalStorage(LOCAL_STORAGE_APPS_KEY, updated);
  return true;
}

export async function saveAssessmentReport(reportData) {
  const payload = {
    id: reportData.id || ('rep-' + Date.now()),
    ...reportData,
    assessment_date: reportData.assessment_date || new Date().toISOString().split('T')[0]
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('assessment_reports')
        .upsert([payload])
        .select()
        .single();
      if (!error && data) return data;
    } catch (e) {
      console.warn('Supabase save report error:', e);
    }
  }

  const reports = getLocalStorage(LOCAL_STORAGE_REPORTS_KEY, INITIAL_SEED_REPORTS);
  const existingIdx = reports.findIndex(r => r.id === payload.id || r.application_id === payload.application_id);
  
  let updatedReports;
  if (existingIdx >= 0) {
    reports[existingIdx] = payload;
    updatedReports = [...reports];
  } else {
    updatedReports = [payload, ...reports];
  }
  
  setLocalStorage(LOCAL_STORAGE_REPORTS_KEY, updatedReports);
  return payload;
}

export async function getAssessmentReport(idOrAppId) {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('assessment_reports')
        .select('*')
        .or(`id.eq.${idOrAppId},application_id.eq.${idOrAppId}`)
        .single();
      if (!error && data) return data;
    } catch (e) {
      console.warn('Supabase get report error:', e);
    }
  }

  const reports = getLocalStorage(LOCAL_STORAGE_REPORTS_KEY, INITIAL_SEED_REPORTS);
  return reports.find(r => r.id === idOrAppId || r.application_id === idOrAppId) || null;
}

export async function saveWorkbook(workbookData) {
  const payload = {
    id: workbookData.id || ('wb-' + Date.now()),
    ...workbookData
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('weekly_workbooks')
        .upsert([payload])
        .select()
        .single();
      if (!error && data) return data;
    } catch (e) {
      console.warn('Supabase save workbook error:', e);
    }
  }

  const workbooks = getLocalStorage(LOCAL_STORAGE_WORKBOOKS_KEY, INITIAL_SEED_WORKBOOKS);
  const existingIdx = workbooks.findIndex(w => w.id === payload.id);
  let updated;
  if (existingIdx >= 0) {
    workbooks[existingIdx] = payload;
    updated = [...workbooks];
  } else {
    updated = [payload, ...workbooks];
  }
  setLocalStorage(LOCAL_STORAGE_WORKBOOKS_KEY, updated);
  return payload;
}

export async function getWorkbooks(applicationId) {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('weekly_workbooks')
        .select('*')
        .eq('application_id', applicationId)
        .order('week_number', { ascending: true });
      if (!error && data) return data;
    } catch (e) {
      console.warn('Supabase fetch workbooks error:', e);
    }
  }

  const workbooks = getLocalStorage(LOCAL_STORAGE_WORKBOOKS_KEY, INITIAL_SEED_WORKBOOKS);
  return workbooks.filter(w => w.application_id === applicationId);
}
