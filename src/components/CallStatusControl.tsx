import React, { useState, useEffect } from 'react';
import { CallStatus, ALL_CALL_STATUSES } from '../types';
import { ChevronDown, Check, Save, Clock } from 'lucide-react';
import { getStatusStyle, CallStatusBadge } from './CallStatusBadge';

interface CallStatusControlProps {
  id?: string;
  currentStatus: CallStatus | string;
  lastCallDate?: string | null;
  onSaveStatus: (newStatus: CallStatus) => void;
  compact?: boolean;
}

export const CallStatusControl: React.FC<CallStatusControlProps> = ({
  id,
  currentStatus = 'কল করা হয়নি',
  lastCallDate,
  onSaveStatus,
  compact = false
}) => {
  const [selectedStatus, setSelectedStatus] = useState<CallStatus>(
    (currentStatus as CallStatus) || 'কল করা হয়নি'
  );
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  useEffect(() => {
    setSelectedStatus((currentStatus as CallStatus) || 'কল করা হয়নি');
  }, [currentStatus]);

  const handleSave = () => {
    onSaveStatus(selectedStatus);
    setShowSavedFeedback(true);
    setTimeout(() => {
      setShowSavedFeedback(false);
    }, 2000);
  };

  const statusConfig = getStatusStyle(selectedStatus);
  const isDirty = selectedStatus !== currentStatus;

  return (
    <div className="w-full space-y-2">
      {/* Selector & Save Button Row */}
      <div className="flex items-center gap-2">
        {/* Status Dropdown */}
        <div className="relative flex-1 min-w-0">
          <select
            id={id ? `${id}-status-select` : undefined}
            value={selectedStatus}
            onChange={(e) => {
              const newStatus = e.target.value as CallStatus;
              setSelectedStatus(newStatus);
            }}
            className={`w-full appearance-none pl-3 pr-7 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-['Hind_Siliguri',_sans-serif] ${
              statusConfig.bg
            }`}
          >
            {ALL_CALL_STATUSES.map((status) => (
              <option key={status} value={status} className="bg-white text-slate-800 py-1">
                {status}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-current opacity-70">
            <ChevronDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Save Button */}
        <button
          type="button"
          id={id ? `${id}-save-btn` : undefined}
          onClick={handleSave}
          className={`inline-flex items-center justify-center space-x-1 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer font-['Hind_Siliguri',_sans-serif] flex-shrink-0 shadow-xs ${
            isDirty
              ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white animate-pulse'
              : 'bg-slate-800 hover:bg-slate-900 active:bg-black text-white'
          }`}
          title="কলের অবস্থা সেভ করুন"
        >
          {showSavedFeedback ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300">সেভড</span>
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              <span>সেভ</span>
            </>
          )}
        </button>
      </div>

      {/* Status Info Footer: Badge / Timestamp */}
      <div className="flex items-center justify-between text-[11px] px-0.5 flex-wrap gap-1 font-['Hind_Siliguri',_sans-serif]">
        {lastCallDate ? (
          <div className="flex items-center space-x-1 text-slate-600 font-medium">
            <Clock className="w-3 h-3 text-slate-400 flex-shrink-0" />
            <span>শেষ কল: {lastCallDate}</span>
          </div>
        ) : (
          <span className="text-slate-400 text-[11px]">কলের অবস্থা সিলেক্ট করে সেভ চাপুন</span>
        )}

        {showSavedFeedback && (
          <span className="inline-flex items-center space-x-1 text-emerald-600 font-bold text-[11px] animate-in fade-in">
            <Check className="w-3 h-3" />
            <span>সংরক্ষিত হয়েছে</span>
          </span>
        )}
      </div>
    </div>
  );
};
