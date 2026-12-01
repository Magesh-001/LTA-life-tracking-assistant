import React, { useState } from 'react';
import { TrackingProvider, useTracking } from './context/TrackingContext';
import { Sidebar, NavTab } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { MobileDrawer } from './components/layout/MobileDrawer';
import { TrackerCreationWizard } from './components/wizard/TrackerCreationWizard';
import { AuthModal } from './components/auth/AuthModal';
import { MobileInstallModal } from './components/mobile/MobileInstallModal';

// Views
import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { MyDayView } from './views/MyDayView';
import { CalendarView } from './views/CalendarView';
import { TasksProjectsView } from './views/TasksProjectsView';
import { HabitsView } from './views/HabitsView';
import { GoalsView } from './views/GoalsView';
import { TimeTrackerView } from './views/TimeTrackerView';
import { StudyView } from './views/StudyView';
import { FitnessView } from './views/FitnessView';
import { SleepNutritionView } from './views/SleepNutritionView';
import { FinanceView } from './views/FinanceView';
import { JournalNotesView } from './views/JournalNotesView';
import { MemoriesView } from './views/MemoriesView';
import { RemindersView } from './views/RemindersView';
import { AnalyticsView } from './views/AnalyticsView';
import { AIInsightsView } from './views/AIInsightsView';
import { ArchiveView } from './views/ArchiveView';
import { ProfileSettingsView } from './views/ProfileSettingsView';

const AppContent: React.FC = () => {
  const { metrics, authSession } = useTracking();

  // If user is not authenticated and has not chosen to explore as guest, show login page by default
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    return authSession.isAuthenticated ? 'dashboard' : 'login';
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileInstallOpen, setIsMobileInstallOpen] = useState(false);

  // If activeTab is 'login', render full-screen Login Page
  if (activeTab === 'login') {
    return (
      <LoginView
        onSuccess={() => setActiveTab('dashboard')}
        onExploreAsGuest={() => setActiveTab('dashboard')}
      />
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            onOpenWizard={() => setIsWizardOpen(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
      case 'my-day':
        return <MyDayView />;
      case 'calendar':
        return <CalendarView />;
      case 'tasks':
      case 'projects':
        return <TasksProjectsView />;
      case 'habits':
        return <HabitsView />;
      case 'goals':
        return <GoalsView />;
      case 'time-tracker':
        return <TimeTrackerView />;
      case 'study':
        return <StudyView />;
      case 'fitness':
        return <FitnessView />;
      case 'sleep':
      case 'nutrition':
        return <SleepNutritionView />;
      case 'finance':
        return <FinanceView />;
      case 'journal':
      case 'notes':
        return <JournalNotesView />;
      case 'memories':
        return <MemoriesView />;
      case 'reminders':
        return <RemindersView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'ai-insights':
        return <AIInsightsView onOpenWizard={() => setIsWizardOpen(true)} />;
      case 'archive':
        return <ArchiveView />;
      case 'profile':
      case 'settings':
        return (
          <ProfileSettingsView
            onNavigateToLogin={() => setActiveTab('login')}
            onOpenMobileInstall={() => setIsMobileInstallOpen(true)}
          />
        );
      default:
        return (
          <DashboardView
            onOpenWizard={() => setIsWizardOpen(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex bg-brand-background text-brand-text font-body selection:bg-brand-accent selection:text-brand-text">
      {/* Desktop Persistent Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onOpenWizard={() => setIsWizardOpen(true)}
        unreadCount={metrics.unreadNotificationsCount}
      />

      {/* Main Fluid Content Container */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Sticky Top Header */}
        <Header
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenWizard={() => setIsWizardOpen(true)}
          onToggleMobileMenu={() => setIsMobileDrawerOpen(true)}
          onOpenMobileInstall={() => setIsMobileInstallOpen(true)}
          unreadCount={metrics.unreadNotificationsCount}
        />

        {/* View Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderActiveView()}
        </main>

        {/* Mobile Sticky Bottom Navigation */}
        <MobileBottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenWizard={() => setIsWizardOpen(true)}
          onToggleDrawer={() => setIsMobileDrawerOpen(true)}
        />
      </div>

      {/* Mobile Slide-out Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        unreadCount={metrics.unreadNotificationsCount}
      />

      {/* 7-Step Tracker Creation Wizard */}
      <TrackerCreationWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onTrackerCreated={() => setActiveTab('dashboard')}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Mobile App Installation Guide (iPhone & Android) */}
      <MobileInstallModal
        isOpen={isMobileInstallOpen}
        onClose={() => setIsMobileInstallOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <TrackingProvider>
      <AppContent />
    </TrackingProvider>
  );
};

export default App;
