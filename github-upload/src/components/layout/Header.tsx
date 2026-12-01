import React, { useState } from 'react';
import {
  Bell,
  Search,
  Plus,
  Menu,
  CheckCircle2,
  Repeat,
  Target,
  Sparkles,
  HardDrive,
  Save,
  LogOut,
  LogIn,
  Bookmark,
  User,
  Settings,
  Smartphone,
} from 'lucide-react';
import { NavTab } from './Sidebar';
import { BrandLogo } from '../ui/BrandLogo';
import { useTracking } from '../../context/TrackingContext';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenWizard: () => void;
  onOpenQuickTask?: () => void;
  onOpenQuickHabit?: () => void;
  onToggleMobileMenu: () => void;
  onOpenMobileInstall?: () => void;
  unreadCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onOpenWizard,
  onOpenQuickTask,
  onOpenQuickHabit,
  onToggleMobileMenu,
  onOpenMobileInstall,
  unreadCount = 0,
}) => {
  const { state, authSession, logout, saveClientMemoryNow, clientMemoryInfo } = useTracking();
  const [showQuickMenu, setShowQuickMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const userName = state.profile.displayName || 'Alex';
  const userInitial = userName.charAt(0).toUpperCase() || 'A';

  const getTabTitle = (tab: NavTab): string => {
    switch (tab) {
      case 'dashboard':
        return 'Dashboard';
      case 'my-day':
        return 'My Day';
      case 'calendar':
        return 'Calendar';
      case 'tasks':
        return 'Tasks';
      case 'projects':
        return 'Projects';
      case 'habits':
        return 'Habits';
      case 'goals':
        return 'Goals';
      case 'time-tracker':
        return 'Time Tracker';
      case 'study':
        return 'Study & Learning';
      case 'fitness':
        return 'Fitness';
      case 'sleep':
        return 'Sleep Tracker';
      case 'nutrition':
        return 'Nutrition';
      case 'finance':
        return 'Finance Tracker';
      case 'journal':
        return 'Journal';
      case 'notes':
        return 'Notes';
      case 'memories':
        return 'Memories (Memored)';
      case 'reminders':
        return 'Reminders & Notifications';
      case 'analytics':
        return 'Analytics & Reports';
      case 'ai-insights':
        return 'AI Insights';
      case 'archive':
        return 'Archive';
      case 'profile':
        return 'Profile';
      case 'settings':
        return 'Settings';
      case 'login':
        return 'Authentication';
      default:
        return 'LTA';
    }
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 sm:px-6 bg-white/90 backdrop-blur-md border-b border-light-outline-variant">
      {/* Left: Mobile hamburger & Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileMenu}
          className="md:hidden p-2 rounded-lg text-brand-text hover:bg-brand-surface border border-light-outline-variant"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="md:hidden">
          <BrandLogo size={28} showText={false} />
        </div>

        <div>
          <h1 className="font-display text-lg sm:text-xl font-normal text-brand-text">
            {getTabTitle(activeTab)}
          </h1>
          <p className="hidden sm:block text-xs text-brand-text-secondary">
            {todayFormatted} • Zero-Start Personal OS
          </p>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Client Memory Status Pill */}
        <button
          onClick={() => {
            saveClientMemoryNow();
            onSelectTab('memories');
          }}
          title="Click to force save or view memories"
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-brand-surface hover:bg-light-primary-container border border-light-outline-variant text-[11px] font-medium text-brand-text-secondary hover:text-brand-primary transition-all cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span>Client Memory: <strong className="text-brand-text font-semibold">Remembered</strong></span>
        </button>

        {/* Mobile App Install Button */}
        {onOpenMobileInstall && (
          <button
            onClick={onOpenMobileInstall}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-brand-surface hover:bg-light-primary-container border border-light-outline-variant text-[11px] font-semibold text-brand-text hover:text-brand-primary transition-all cursor-pointer"
            title="Install for Android & iPhone"
          >
            <Smartphone className="w-3.5 h-3.5 text-brand-primary" />
            <span>App (iOS/Android)</span>
          </button>
        )}

        {/* Quick Add Menu */}
        <div className="relative">
          <button
            onClick={() => setShowQuickMenu(!showQuickMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-light-primary-container text-light-on-primary-container hover:bg-[#EAE0FF] text-xs sm:text-sm font-semibold transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4 text-brand-primary" />
            <span className="hidden sm:inline">Quick Add</span>
          </button>

          {showQuickMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowQuickMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white border border-light-outline-variant shadow-lg z-50 py-1.5 animate-in fade-in zoom-in-95">
                <button
                  onClick={() => {
                    setShowQuickMenu(false);
                    onOpenWizard();
                  }}
                  className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs font-medium text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-brand-primary" />
                  New Custom Tracker
                </button>
                <button
                  onClick={() => {
                    setShowQuickMenu(false);
                    onSelectTab('memories');
                  }}
                  className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs font-medium text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                >
                  <Bookmark className="w-4 h-4 text-brand-primary" />
                  Capture Memory
                </button>
                {onOpenQuickTask && (
                  <button
                    onClick={() => {
                      setShowQuickMenu(false);
                      onOpenQuickTask();
                    }}
                    className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs font-medium text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-primary" />
                    New Task
                  </button>
                )}
                {onOpenQuickHabit && (
                  <button
                    onClick={() => {
                      setShowQuickMenu(false);
                      onOpenQuickHabit();
                    }}
                    className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs font-medium text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                  >
                    <Repeat className="w-4 h-4 text-brand-primary" />
                    New Habit
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        {/* Notifications Button */}
        <button
          onClick={() => onSelectTab('reminders')}
          className="relative p-2 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface border border-light-outline-variant transition-colors cursor-pointer"
          title="Reminders & Notifications"
        >
          <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold text-white bg-brand-primary rounded-full ring-2 ring-white">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Profile Avatar with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-light-primary-container text-light-on-primary-container font-display font-semibold text-xs sm:text-sm ring-1 ring-light-outline-variant hover:ring-brand-primary transition-all cursor-pointer"
            title="User Profile & Session"
          >
            {userInitial}
          </button>

          {showProfileMenu && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white border border-light-outline-variant shadow-xl z-50 py-2 animate-in fade-in zoom-in-95">
                <div className="px-4 py-2 border-b border-light-outline-variant/60">
                  <p className="text-xs font-bold text-brand-text truncate">{userName}</p>
                  <p className="text-[11px] text-brand-text-secondary truncate">{state.profile.email}</p>
                  <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-success-container text-on-success-container font-medium">
                    {authSession.isAuthenticated ? 'Authenticated' : 'Guest Demo'}
                  </span>
                </div>

                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onSelectTab('profile');
                    }}
                    className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                  >
                    <User className="w-4 h-4 text-brand-text-secondary" />
                    Profile & Settings
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      onSelectTab('memories');
                    }}
                    className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4 text-brand-text-secondary" />
                    Memories Vault (Memored)
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      saveClientMemoryNow();
                    }}
                    className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-success" />
                    Save Memory Now
                  </button>

                  {onOpenMobileInstall && (
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onOpenMobileInstall();
                      }}
                      className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-brand-text hover:bg-brand-surface hover:text-brand-primary text-left cursor-pointer"
                    >
                      <Smartphone className="w-4 h-4 text-brand-primary" />
                      iPhone & Android App
                    </button>
                  )}
                </div>

                <div className="pt-1 border-t border-light-outline-variant/60">
                  {authSession.isAuthenticated ? (
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        logout();
                      }}
                      className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-error hover:bg-error-container/40 text-left font-medium cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        onSelectTab('login');
                      }}
                      className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-brand-primary hover:bg-light-primary-container text-left font-medium cursor-pointer"
                    >
                      <LogIn className="w-4 h-4" />
                      Sign In / Register
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
