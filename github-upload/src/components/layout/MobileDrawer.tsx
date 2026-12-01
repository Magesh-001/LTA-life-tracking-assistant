import React from 'react';
import {
  X,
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
  LogIn,
  LogOut,
} from 'lucide-react';
import { NavTab } from './Sidebar';
import { BrandLogo } from '../ui/BrandLogo';
import { useTracking } from '../../context/TrackingContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  unreadCount?: number;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  unreadCount = 0,
}) => {
  const { authSession, logout } = useTracking();
  if (!isOpen) return null;

  const handleSelect = (tab: NavTab) => {
    onSelectTab(tab);
    onClose();
  };

  const allItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: number; group: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, group: 'Core' },
    { id: 'my-day', label: 'My Day', icon: <Sun className="w-5 h-5" />, group: 'Core' },
    { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-5 h-5" />, group: 'Core' },

    { id: 'tasks', label: 'Tasks', icon: <CheckCircle2 className="w-5 h-5" />, group: 'Productivity' },
    { id: 'projects', label: 'Projects', icon: <FolderOpen className="w-5 h-5" />, group: 'Productivity' },
    { id: 'habits', label: 'Habits', icon: <Repeat className="w-5 h-5" />, group: 'Productivity' },
    { id: 'goals', label: 'Goals', icon: <Target className="w-5 h-5" />, group: 'Productivity' },
    { id: 'time-tracker', label: 'Time Tracker', icon: <Timer className="w-5 h-5" />, group: 'Productivity' },

    { id: 'study', label: 'Study & Learning', icon: <GraduationCap className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'fitness', label: 'Fitness', icon: <Dumbbell className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'sleep', label: 'Sleep Tracker', icon: <Moon className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'nutrition', label: 'Nutrition', icon: <Utensils className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'finance', label: 'Finance Tracker', icon: <Wallet className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'journal', label: 'Journal', icon: <BookOpen className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'notes', label: 'Notes', icon: <StickyNote className="w-5 h-5" />, group: 'Lifestyle' },
    { id: 'memories', label: 'Memories (Memored)', icon: <Bookmark className="w-5 h-5" />, group: 'Lifestyle' },

    { id: 'reminders', label: 'Reminders', icon: <Bell className="w-5 h-5" />, badge: unreadCount, group: 'System' },
    { id: 'analytics', label: 'Analytics & Reports', icon: <BarChart3 className="w-5 h-5" />, group: 'System' },
    { id: 'ai-insights', label: 'AI Insights', icon: <Sparkles className="w-5 h-5" />, group: 'System' },
    { id: 'archive', label: 'Archive', icon: <Archive className="w-5 h-5" />, group: 'System' },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" />, group: 'System' },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, group: 'System' },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-text/30 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
        <div className="flex items-center justify-between p-4 border-b border-light-outline-variant">
          <BrandLogo size={32} showText={true} showTagline={false} />
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-brand-text-secondary hover:text-brand-text hover:bg-brand-surface"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {['Core', 'Productivity', 'Lifestyle', 'System'].map((group) => (
            <div key={group} className="space-y-1">
              <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-text-secondary/70">
                {group}
              </div>
              {allItems
                .filter((item) => item.group === group)
                .map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`flex items-center justify-between w-full px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-light-primary-container text-light-on-primary-container font-semibold'
                          : 'text-brand-text hover:bg-brand-surface'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isActive ? 'text-brand-primary' : 'text-brand-text-secondary'}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                      {item.badge && item.badge > 0 ? (
                        <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-brand-primary text-white">
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>

        {/* Mobile Drawer Auth Footer */}
        <div className="p-4 border-t border-light-outline-variant bg-brand-surface/40">
          {authSession.isAuthenticated ? (
            <button
              onClick={() => {
                logout();
                onClose();
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-error/30 text-error hover:bg-error-container/30 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              onClick={() => handleSelect('login')}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-brand-primary text-white hover:bg-brand-primary/95 text-xs font-semibold transition-colors shadow-xs"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In / Register</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
