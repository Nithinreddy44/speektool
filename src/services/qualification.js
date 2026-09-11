/**
 * Configurable Lead Priority Decision-Support Scoring Engine
 * Evaluates applicants on a 0-100 scale based on 5 weighted pillars:
 * 1. Urgency (Importance score 1-10 + Joining timeline) - 25%
 * 2. Commitment (Weekly hours & session availability) - 25%
 * 3. Programme Fit (Struggle detail depth & reason for fit) - 20%
 * 4. Availability Alignment (Saturday + Sunday weekend fit) - 15%
 * 5. Budget Alignment (₹8,000 standard vs flexible tiers) - 15%
 * 
 * NOTE: This is an internal decision-support metric for the coach. 
 * It NEVER auto-rejects or auto-accepts candidates. Coach maintains 100% control.
 */

export const DEFAULT_PRIORITY_WEIGHTS = {
  urgency: 25,
  commitment: 25,
  fit: 20,
  availability: 15,
  budget: 15,
};

export function calculateLeadPriority(data, weights = DEFAULT_PRIORITY_WEIGHTS) {
  let urgencyScore = 0;
  let commitmentScore = 0;
  let fitScore = 0;
  let availabilityScore = 0;
  let budgetScore = 0;

  // 1. Urgency Evaluation (25 pts max)
  const importanceRating = Number(data.importance_rating) || 7;
  const timeline = data.joining_timeline || 'Immediately';
  
  const importancePts = (importanceRating / 10) * 15; // Max 15 pts
  let timelinePts = 10;
  if (timeline === 'Immediately') timelinePts = 10;
  else if (timeline === 'Within 7 days') timelinePts = 8;
  else if (timeline === 'Within 2 weeks') timelinePts = 6;
  else if (timeline === 'Within 30 days') timelinePts = 4;
  else timelinePts = 2; // Just exploring

  urgencyScore = Math.min(25, importancePts + timelinePts);

  // 2. Commitment Evaluation (25 pts max)
  const days = data.preferred_days || [];
  const hours = Number(data.weekly_commitment_hours) || 6;
  
  let hoursPts = hours >= 6 ? 15 : hours >= 4 ? 10 : 5;
  let daysPts = days.length >= 3 ? 10 : days.length >= 2 ? 8 : 4;
  commitmentScore = Math.min(25, hoursPts + daysPts);

  // 3. Programme Fit Evaluation (20 pts max)
  const struggleLength = (data.biggest_struggle || '').length;
  const fitLength = (data.why_right_fit || '').length;
  
  let detailPts = 0;
  if (struggleLength > 50 && fitLength > 50) detailPts = 20;
  else if (struggleLength > 20 || fitLength > 20) detailPts = 12;
  else detailPts = 6;

  fitScore = Math.min(20, detailPts);

  // 4. Availability Alignment (15 pts max)
  const hasSat = days.includes('Saturday') || days.includes('sat');
  const hasSun = days.includes('Sunday') || days.includes('sun');
  
  if (hasSat && hasSun) availabilityScore = 15;
  else if (hasSat || hasSun) availabilityScore = 10;
  else availabilityScore = 5;

  // 5. Budget Alignment (15 pts max)
  const budget = data.budget_expectation || '';
  if (budget.includes('10,000') || budget.includes('standard')) budgetScore = 15;
  else if (budget.includes('8,000')) budgetScore = 12;
  else if (budget.includes('6,000')) budgetScore = 9;
  else if (budget.includes('5,000')) budgetScore = 6;
  else budgetScore = 4; // Below 5k or explore

  // Total Priority Calculation
  const totalScore = Math.round(urgencyScore + commitmentScore + fitScore + availabilityScore + budgetScore);

  let priorityTier = 'Standard';
  let badgeColor = '#64748B';
  if (totalScore >= 75) {
    priorityTier = 'High Priority';
    badgeColor = '#059669';
  } else if (totalScore >= 55) {
    priorityTier = 'Medium Priority';
    badgeColor = '#D97706';
  }

  return {
    score: Math.min(100, totalScore),
    priorityTier,
    badgeColor,
    breakdown: {
      urgency: Math.round(urgencyScore),
      commitment: Math.round(commitmentScore),
      fit: Math.round(fitScore),
      availability: Math.round(availabilityScore),
      budget: Math.round(budgetScore),
    }
  };
}
