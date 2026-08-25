import React from 'react';
import { CallStatus, ALL_CALL_STATUSES } from '../types';
import { ChevronDown } from 'lucide-react';
import { getStatusStyle } from './CallStatusBadge';

interface CallStatusSelectorProps {
  id?: string;
  value?: CallStatus | string;
  onChange: (newStatus: CallStatus) => void;
  disabled?: boolean;
}

export const CallStatusSelector: React.FC<CallStatusSelectorProps> = ({
  id,
  value = 'কল করা হয়নি',
  onChange,
  disabled = false
}) => {
  const currentConfig = getStatusStyle(value);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value as CallStatus;
    onChange(selected);
  };

  return (
    <div className="relative inline-block w-full">
      <div className="relative flex items-center">
        <select
          id={id || `status-select-${Math.random()}`}
          value={value}
          onChange={handleChange}
          disabled={disabled}
          className={`w-full appearance-none pl-3.5 pr-8 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-['Hind_Siliguri',_sans-serif] ${
            currentConfig.bg
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:brightness-95'}`}
        >
          {ALL_CALL_STATUSES.map((status) => (
            <option key={status} value={status} className="bg-white text-slate-800 py-1">
              {status}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-current opacity-70">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
