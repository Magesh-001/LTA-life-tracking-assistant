import React from 'react';
import { LayoutDashboard, Sun, Plus, Repeat, Menu } from 'lucide-react';
import { NavTab } from './Sidebar';

interface MobileBottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenWizard: () => void;
  onToggleDrawer: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenWizard,
  onToggleDrawer,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-light-outline-variant px-3 py-2 flex items-center justify-around safe-area-pb">
      <button
        onClick={() => onSelectTab('dashboard')}
        className={`flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
          activeTab === 'dashboard' ? 'text-brand-primary' : 'text-brand-text-secondary'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" />
        <span>Dashboard</span>
      </button>

      <button
        onClick={() => onSelectTab('my-day')}
        className={`flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
          activeTab === 'my-day' ? 'text-brand-primary' : 'text-brand-text-secondary'
        }`}
      >
        <Sun className="w-5 h-5" />
        <span>My Day</span>
      </button>

      {/* Floating Center Action */}
      <button
        onClick={onOpenWizard}
        className="flex items-center justify-center -mt-5 w-12 h-12 rounded-full bg-brand-primary text-white shadow-lta-soft hover:bg-[#6441E6] transition-transform active:scale-95"
        title="Create Tracker"
      >
        <Plus className="w-6 h-6" />
      </button>

      <button
        onClick={() => onSelectTab('habits')}
        className={`flex flex-col items-center gap-1 p-1 text-[11px] font-medium transition-colors ${
          activeTab === 'habits' ? 'text-brand-primary' : 'text-brand-text-secondary'
        }`}
      >
        <Repeat className="w-5 h-5" />
        <span>Habits</span>
      </button>

      <button
        onClick={onToggleDrawer}
        className="flex flex-col items-center gap-1 p-1 text-[11px] font-medium text-brand-text-secondary hover:text-brand-primary transition-colors"
      >
        <Menu className="w-5 h-5" />
        <span>All</span>
      </button>
    </nav>
  );
};
