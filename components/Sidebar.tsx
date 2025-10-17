
import React from 'react';
import type { View } from '../types';
import { DashboardIcon, QuestIcon, ChallengeIcon, L1FEIcon } from './Icons';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-left rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-brand-primary text-white shadow-lg'
        : 'text-content-200 hover:bg-base-300 hover:text-content-100'
    }`}
  >
    {icon}
    <span className="ml-4 font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  return (
    <aside className="w-64 bg-base-200 p-4 flex flex-col border-r border-base-300">
      <div className="flex items-center gap-2 px-2 pb-6 mb-6 border-b border-base-300">
        <L1FEIcon className="w-10 h-10 text-brand-secondary" />
        <span className="text-xl font-bold tracking-wider">L1FE</span>
      </div>
      <nav className="flex flex-col gap-2">
        <NavItem
          icon={<DashboardIcon className="w-6 h-6" />}
          label="Dashboard"
          isActive={currentView === 'dashboard'}
          onClick={() => setView('dashboard')}
        />
        <NavItem
          icon={<QuestIcon className="w-6 h-6" />}
          label="Quest Templates"
          isActive={currentView === 'quests'}
          onClick={() => setView('quests')}
        />
        <NavItem
          icon={<ChallengeIcon className="w-6 h-6" />}
          label="Challenges"
          isActive={currentView === 'challenges'}
          onClick={() => setView('challenges')}
        />
      </nav>
      <div className="mt-auto text-center text-content-200 text-xs">
        <p>&copy; 2024 L1FE Game Studios</p>
        <p>Admin Panel v1.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;
