import React from 'react';
import { Menu, PhoneCall, Database } from 'lucide-react';
import { ActiveTabType } from './NavigationDrawer';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  activeCount?: number;
  activeTab?: ActiveTabType;
  onOpenMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = 'Calling List',
  subtitle = 'কলিং লিস্ট ম্যানেজার',
  activeCount,
  activeTab = 'current',
  onOpenMenu
}) => {
  return (
    <header
      id="app-header"
      className="sticky top-0 z-30 bg-slate-900 text-white shadow-sm border-b border-slate-800"
    >
      <div className="max-w-3xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between">
        {/* Left Side: Hamburger Menu & Logo */}
        <div className="flex items-center space-x-2.5">
          {/* Hamburger Menu Toggle Button */}
          <button
            id="btn-open-menu"
            onClick={onOpenMenu}
            className="p-2 -ml-1 rounded-xl bg-slate-800/80 hover:bg-slate-700 active:bg-slate-800 text-white border border-slate-700/80 transition-colors flex items-center justify-center cursor-pointer"
            aria-label="মেনু খুলুন"
            title="মেনু খুলুন"
          >
            <Menu className="w-5 h-5 text-slate-100" />
          </button>

          {/* Icon & Title */}
          <div className="flex items-center space-x-2.5">
            <div
              id="header-icon-container"
              className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm flex-shrink-0 ${
                activeTab === 'permanent' ? 'bg-emerald-600' : 'bg-blue-600'
              }`}
            >
              {activeTab === 'permanent' ? (
                <Database className="w-4.5 h-4.5" />
              ) : (
                <PhoneCall className="w-4.5 h-4.5" />
              )}
            </div>

            <div>
              <h1 id="app-title" className="text-sm sm:text-base font-bold tracking-tight text-white leading-tight flex items-center gap-1.5">
                <span>{activeTab === 'permanent' ? 'স্থায়ী তালিকা' : title}</span>
                {activeTab === 'permanent' && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-sm bg-emerald-900/80 text-emerald-300 border border-emerald-700/50 font-normal">
                    সংরক্ষিত
                  </span>
                )}
              </h1>
              <p id="app-subtitle" className="text-[11px] text-slate-400 font-medium font-['Hind_Siliguri',_sans-serif]">
                {activeTab === 'permanent' ? 'স্থায়ী সংরক্ষিত কন্টাক্ট ডেটাবেজ' : subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Status Badge */}
        <div id="header-status-badge" className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
            <span
              className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                activeTab === 'permanent' ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-500'
              }`}
            ></span>
            {activeCount !== undefined && activeCount > 0
              ? `${activeCount} জন`
              : 'Active'}
          </span>
        </div>
      </div>
    </header>
  );
};
