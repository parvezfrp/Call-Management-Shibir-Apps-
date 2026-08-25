import React, { ReactNode } from 'react';
import { Header } from './Header';
import { ActiveTabType } from './NavigationDrawer';

interface LayoutProps {
  children: ReactNode;
  activeCount?: number;
  activeTab?: ActiveTabType;
  onOpenMenu: () => void;
  isEmpty?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activeCount,
  activeTab = 'current',
  onOpenMenu,
  isEmpty = true
}) => {
  return (
    <div
      id="app-root-layout"
      className="min-h-screen bg-slate-100 flex flex-col justify-between"
    >
      <div className="w-full max-w-3xl mx-auto min-h-screen bg-slate-50 shadow-sm border-x border-slate-200/70 flex flex-col">
        {/* Sticky Top Header / App Bar */}
        <Header
          activeCount={activeCount}
          activeTab={activeTab}
          onOpenMenu={onOpenMenu}
        />

        {/* Main Content Area */}
        <main
          id="main-content-area"
          className={`flex-1 px-3 py-4 sm:px-6 sm:py-6 flex flex-col ${
            isEmpty ? 'justify-center' : 'justify-start'
          }`}
        >
          {children}
        </main>

        {/* Minimal Footer / Status Info */}
        <footer
          id="app-footer"
          className="py-3 px-4 text-center border-t border-slate-200 bg-white/70 text-slate-400 text-xs"
        >
          <p id="footer-text">
            Calling List Manager • Android & Mobile Optimized
          </p>
        </footer>
      </div>
    </div>
  );
};
