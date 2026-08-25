import React from 'react';
import {
  X,
  Database,
  FileSpreadsheet,
  PhoneCall,
  Info,
  ShieldCheck,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export type ActiveTabType = 'current' | 'permanent';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: ActiveTabType;
  onSelectTab: (tab: ActiveTabType) => void;
  currentCount: number;
  permanentCount: number;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab,
  currentCount,
  permanentCount
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div id="drawer-wrapper" className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Overlay */}
          <motion.div
            id="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs cursor-pointer"
          />

          {/* Drawer Sidebar */}
          <motion.aside
            id="drawer-sidebar"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="fixed top-0 bottom-0 left-0 w-4/5 max-w-xs bg-slate-900 text-white shadow-2xl z-50 flex flex-col justify-between border-r border-slate-800"
          >
            {/* Drawer Header */}
            <div>
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white leading-tight">
                      মেনু অপশন
                    </h2>
                    <p className="text-[11px] text-slate-400 font-medium font-['Hind_Siliguri',_sans-serif]">
                      কলিং লিস্ট ম্যানেজার
                    </p>
                  </div>
                </div>

                <button
                  id="btn-close-drawer"
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="মেনু বন্ধ করুন"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Menu Items */}
              <nav className="p-3 space-y-1.5">
                {/* 1. Upload / Current Active List */}
                <button
                  id="menu-item-current-list"
                  onClick={() => {
                    onSelectTab('current');
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === 'current'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <FileSpreadsheet
                      className={`w-5 h-5 ${
                        activeTab === 'current' ? 'text-white' : 'text-blue-400'
                      }`}
                    />
                    <div>
                      <span className="block font-['Hind_Siliguri',_sans-serif]">
                        বর্তমান তালিকা (Excel আপলোড)
                      </span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ফাইল আপলোড ও কলিং
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold font-mono ${
                      activeTab === 'current'
                        ? 'bg-blue-700/80 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {currentCount}
                  </span>
                </button>

                {/* 2. Permanent / Saved List (স্থায়ী তালিকা) */}
                <button
                  id="menu-item-permanent-list"
                  onClick={() => {
                    onSelectTab('permanent');
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === 'permanent'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Database
                      className={`w-5 h-5 ${
                        activeTab === 'permanent'
                          ? 'text-white'
                          : 'text-emerald-400'
                      }`}
                    />
                    <div>
                      <span className="block font-['Hind_Siliguri',_sans-serif]">
                        স্থায়ী তালিকা
                      </span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        সংরক্ষিত কন্টাক্ট ও কলিং
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold font-mono ${
                      activeTab === 'permanent'
                        ? 'bg-emerald-700/80 text-white'
                        : 'bg-slate-800 text-emerald-400 border border-emerald-900/50'
                    }`}
                  >
                    {permanentCount}
                  </span>
                </button>
              </nav>

              {/* Info Card inside Drawer */}
              <div className="p-3 mx-3 mt-2 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-400 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-slate-300 font-semibold font-['Hind_Siliguri',_sans-serif]">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>স্থায়ী ডেটা সংরক্ষণ</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-400 font-['Hind_Siliguri',_sans-serif]">
                  এক্সেলে আপলোড করা তালিকা স্বয়ংক্রিয়ভাবে ব্রাউজারের স্থায়ী মেমরিতে সংরক্ষিত থাকে। যেকোনো সময় এখান থেকে সরাসরি কল করতে পারবেন।
                </p>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">
              <p>Calling List Manager v1.0</p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
