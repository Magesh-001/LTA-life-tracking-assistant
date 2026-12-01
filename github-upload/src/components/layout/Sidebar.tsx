import React from 'react';
import {
  LayoutDashboard,
  Sun,
  Calendar,
  CheckCircle2,
  FolderOpen,
  Repeat,
  Target,
  Timer,
  GraduationCap,
  Dumbbell,
  Moon,
  Utensils,
  Wallet,
  BookOpen,
  StickyNote,
  Bookmark,
  Bell,
  BarChart3,
  Sparkles,
  Archive,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  LogOut,
  LogIn,
} from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { useTracking } from '../../context/TrackingContext';

export type NavTab =
  | 'dashboard'
  | 'my-day'
  | 'calendar'
  | 'tasks'
  | 'projects'
  | 'habits'
  | 'goals'
  | 'time-tracker'
  | 'study'
  | 'fitness'
  | 'sleep'
  | 'nutrition'
  | 'finance'
  | 'journal'
  | 'notes'
  | 'memories'
  | 'reminders'
  | 'analytics'
  | 'ai-insights'
  | 'archive'
  | 'profile'
  | 'settings'
  | 'login';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onOpenWizard: () => void;
  unreadCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  onOpenWizard,
  unreadCount = 0,
}) => {
  const { state, authSession, logout } = useTracking();
  const userName = state.profile.displayName || 'Alex';
  const userInitial = userName.charAt(0).toUpperCase() || 'A';

  const primaryNavItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5 shrink-0" /> },
    { id: 'my-day', label: 'My Day', icon: <Sun className="w-5 h-5 shrink-0" /> },
    { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-5 h-5 shrink-0" /> },
  ];

  const trackerNavItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: 'tasks', label: 'Tasks', icon: <CheckCircle2 className="w-5 h-5 shrink-0" /> },
    { id: 'projects', label: 'Projects', icon: <FolderOpen className="w-5 h-5 shrink-0" /> },
    { id: 'habits', label: 'Habits', icon: <Repeat className="w-5 h-5 shrink-0" /> },
    { id: 'goals', label: 'Goals', icon: <Target className="w-5 h-5 shrink-0" /> },
    { id: 'time-tracker', label: 'Time Tracker', icon: <Timer className="w-5 h-5 shrink-0" /> },
    { id: 'study', label: 'Study & Learning', icon: <GraduationCap className="w-5 h-5 shrink-0" /> },
    { id: 'fitness', label: 'Fitness', icon: <Dumbbell className="w-5 h-5 shrink-0" /> },
    { id: 'sleep', label: 'Sleep', icon: <Moon className="w-5 h-5 shrink-0" /> },
    { id: 'nutrition', label: 'Nutrition', icon: <Utensils className="w-5 h-5 shrink-0" /> },
    { id: 'finance', label: 'Finance', icon: <Wallet className="w-5 h-5 shrink-0" /> },
    { id: 'journal', label: 'Journal', icon: <BookOpen className="w-5 h-5 shrink-0" /> },
    { id: 'notes', label: 'Notes', icon: <StickyNote className="w-5 h-5 shrink-0" /> },
    { id: 'memories', label: 'Memories (Memored)', icon: <Bookmark className="w-5 h-5 shrink-0" /> },
  ];

  const systemNavItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'reminders',
      label: 'Reminders',
      icon: <Bell className="w-5 h-5 shrink-0" />,
      badge: unreadCount,
    },
    { id: 'analytics', label: 'Analytics & Reports', icon: <BarChart3 className="w-5 h-5 shrink-0" /> },
    { id: 'ai-insights', label: 'AI Insights', icon: <Sparkles className="w-5 h-5 shrink-0" /> },
    { id: 'archive', label: 'Archive', icon: <Archive className="w-5 h-5 shrink-0" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5 shrink-0" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5 shrink-0" /> },
  ];

  const renderNavItem = (item: { id: NavTab; label: string; icon: React.ReactNode; badge?: number }) => {
    const isActive = activeTab === item.id;
    return (
      <button
        key={item.id}
        onClick={() => onSelectTab(item.id)}
        title={isCollapsed ? item.label : undefined}
        className={`group relative flex items-center w-full gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 select-none ${
          isActive
            ? 'bg-light-primary-container text-light-on-primary-container font-semibold shadow-xs'
            : 'text-brand-text hover:bg-brand-surface hover:text-brand-primary'
        }`}
      >
        <span
          className={`transition-colors ${
            isActive ? 'text-brand-primary' : 'text-brand-text-secondary group-hover:text-brand-primary'
          }`}
        >
          {item.icon}
        </span>

        {!isCollapsed && (
          <span className="truncate flex-1 text-left">{item.label}</span>
        )}

        {!isCollapsed && item.badge && item.badge > 0 ? (
          <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-brand-primary text-white">
            {item.badge}
          </span>
        ) : null}

        {/* Mini dot for collapsed unread badge */}
        {isCollapsed && item.badge && item.badge > 0 ? (
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-primary" />
        ) : null}
      </button>
    );
  };

  return (
    <aside
      className={`hidden md:flex flex-col border-r border-light-outline-variant bg-white h-screen sticky top-0 z-30 transition-all duration-200 select-none ${
        isCollapsed ? 'w-[76px]' : 'w-[260px]'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-light-outline-variant/60 min-h-[72px]">
        <BrandLogo size={34} showText={!isCollapsed} showTagline={false} />
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface border border-transparent hover:border-light-outline-variant transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Quick Action Button */}
      <div className="p-3">
        <button
          onClick={onOpenWizard}
          title={isCollapsed ? 'Create Tracker' : undefined}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-brand-primary text-white font-medium shadow-sm hover:bg-[#6441E6] hover:shadow-lta-soft transition-all duration-150 ${
            isCollapsed ? 'px-0' : ''
          }`}
        >
          <Plus className="w-4 h-4 shrink-0" />
          {!isCollapsed && <span className="text-sm">Create Tracker</span>}
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-6">
        {/* Core Nav */}
        <div className="space-y-1">
          {primaryNavItems.map(renderNavItem)}
        </div>

        {/* Trackers Header & List */}
        <div>
          {!isCollapsed && (
            <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-brand-text-secondary/80">
              Trackers & Logs
            </div>
          )}
          <div className="space-y-1">
            {trackerNavItems.map(renderNavItem)}
          </div>
        </div>

        {/* System & Settings */}
        <div>
          {!isCollapsed && (
            <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-brand-text-secondary/80">
              Overview & System
            </div>
          )}
          <div className="space-y-1">
            {systemNavItems.map(renderNavItem)}
          </div>
        </div>
      </div>

      {/* User Footer Profile & Auth Control */}
      <div className="p-3 border-t border-light-outline-variant/60 bg-brand-surface/30">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectTab('profile')}
            className="flex items-center gap-3 flex-1 min-w-0 p-2 rounded-lg hover:bg-white border border-transparent hover:border-light-outline-variant transition-all text-left"
            title="Profile & Settings"
          >
            <div className="w-8 h-8 rounded-full bg-brand-primary/10 text-brand-primary font-display font-semibold flex items-center justify-center shrink-0">
              {userInitial}
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-brand-text truncate">{userName}</p>
                <p className="text-[11px] text-brand-text-secondary truncate">
                  {authSession.isAuthenticated ? 'Logged In' : 'Guest Mode'}
                </p>
              </div>
            )}
          </button>

          {!isCollapsed && (
            <button
              onClick={() => {
                if (authSession.isAuthenticated) {
                  logout();
                } else {
                  onSelectTab('login');
                }
              }}
              title={authSession.isAuthenticated ? 'Sign Out' : 'Sign In'}
              className="p-2 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-white border border-transparent hover:border-light-outline-variant transition-all cursor-pointer"
            >
              {authSession.isAuthenticated ? (
                <LogOut className="w-4 h-4 text-error/80 hover:text-error" />
              ) : (
                <LogIn className="w-4 h-4 text-brand-primary" />
              )}
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
