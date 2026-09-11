import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import ProgrammeSection from './components/ProgrammeSection';
import AssessmentSection from './components/AssessmentSection';
import DeliverablesSection from './components/DeliverablesSection';
import TargetAudienceSection from './components/TargetAudienceSection';
import PricingSection from './components/PricingSection';
import HowItWorksSection from './components/HowItWorksSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import ApplicationModal from './components/ApplicationModal';
import SuccessView from './components/SuccessView';
import AssessmentReportView from './components/AssessmentReportView';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import { isCoachAuthenticated, logoutCoach } from './services/db';

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'success', 'report', 'admin'
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [activeReportId, setActiveReportId] = useState('rep-seed-001');
  const [isAuthenticatedCoach, setIsAuthenticatedCoach] = useState(false);

  useEffect(() => {
    setIsAuthenticatedCoach(isCoachAuthenticated());
  }, []);

  const handleOpenApplication = () => {
    setIsApplicationOpen(true);
  };

  const handleCloseApplication = () => {
    setIsApplicationOpen(false);
  };

  const handleSuccessSubmitted = (result) => {
    setSubmissionResult(result);
    setIsApplicationOpen(false);
    setCurrentView('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToReport = (reportId) => {
    setActiveReportId(reportId || 'rep-seed-001');
    setCurrentView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCoachLoginSuccess = () => {
    setIsAuthenticatedCoach(true);
    setCurrentView('admin');
  };

  const handleCoachLogout = () => {
    logoutCoach();
    setIsAuthenticatedCoach(false);
    setCurrentView('landing');
  };

  return (
    <div className="app-root">
      {/* Global Navigation Bar */}
      <Navbar 
        onOpenApplication={handleOpenApplication}
        onNavigate={setCurrentView}
        activeTab={currentView}
      />

      {/* Main Content Router */}
      {currentView === 'landing' && (
        <main>
          {/* Section 1: Hero */}
          <Hero onOpenApplication={handleOpenApplication} />
          
          {/* Section 2: The Problem */}
          <ProblemSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 3 & 5: The Programme & Personalisation ("This isn't a fixed syllabus.") */}
          <ProgrammeSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 4: The Assessment (8-Parameter Placeholder Structure) */}
          <AssessmentSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 6: What The Client Receives */}
          <DeliverablesSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 7: Who It Is For */}
          <TargetAudienceSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 8: Investment (₹10,000 Current Investment) */}
          <PricingSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 9: How It Works (5-Step Process) */}
          <HowItWorksSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 10: FAQ */}
          <FaqSection onOpenApplication={handleOpenApplication} />
          
          {/* Section 11: Final CTA ("Ready to work on your communication?") */}
          <FinalCtaSection onOpenApplication={handleOpenApplication} />
          
          <Footer onNavigate={setCurrentView} />
        </main>
      )}

      {currentView === 'success' && (
        <SuccessView 
          onBackToHome={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'report' && (
        <AssessmentReportView 
          reportId={activeReportId}
          onBack={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'admin' && (
        isAuthenticatedCoach ? (
          <AdminDashboard 
            onNavigateToReport={handleNavigateToReport}
            onBackToHome={() => setCurrentView('landing')}
            onLogout={handleCoachLogout}
          />
        ) : (
          <AdminLogin 
            onLoginSuccess={handleCoachLoginSuccess}
            onBackToHome={() => setCurrentView('landing')}
          />
        )
      )}

      {/* Multi-Step Qualification Application Drawer/Modal */}
      <ApplicationModal 
        isOpen={isApplicationOpen}
        onClose={handleCloseApplication}
        onSuccessSubmitted={handleSuccessSubmitted}
      />
    </div>
  );
}
