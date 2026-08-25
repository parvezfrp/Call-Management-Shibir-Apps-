import React from 'react';
import { CallStatus } from '../types';
import {
  PhoneCall,
  PhoneOff,
  PhoneMissed,
  Clock,
  HelpCircle,
  Phone,
  PowerOff
} from 'lucide-react';

interface CallStatusBadgeProps {
  status: CallStatus | string;
  size?: 'sm' | 'md';
}

export const getStatusStyle = (status?: CallStatus | string) => {
  switch (status) {
    case 'কল রিসিভ করেছে':
      return {
        bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
        dot: 'bg-emerald-500',
        icon: PhoneCall
      };
    case 'কল রিসিভ করেনি':
      return {
        bg: 'bg-rose-50 text-rose-800 border-rose-300',
        dot: 'bg-rose-500',
        icon: PhoneMissed
      };
    case 'ফোন বন্ধ':
      return {
        bg: 'bg-zinc-100 text-zinc-800 border-zinc-300',
        dot: 'bg-zinc-500',
        icon: PowerOff
      };
    case 'ব্যস্ত':
      return {
        bg: 'bg-amber-50 text-amber-800 border-amber-300',
        dot: 'bg-amber-500',
        icon: PhoneOff
      };
    case 'পরে কল করতে হবে':
      return {
        bg: 'bg-sky-50 text-sky-800 border-sky-300',
        dot: 'bg-sky-500',
        icon: Clock
      };
    case 'অন্যান্য':
      return {
        bg: 'bg-purple-50 text-purple-800 border-purple-300',
        dot: 'bg-purple-500',
        icon: HelpCircle
      };
    case 'কল করা হয়নি':
    default:
      return {
        bg: 'bg-slate-100 text-slate-700 border-slate-300',
        dot: 'bg-slate-400',
        icon: Phone
      };
  }
};

export const CallStatusBadge: React.FC<CallStatusBadgeProps> = ({
  status,
  size = 'md'
}) => {
  const safeStatus = (status as CallStatus) || 'কল করা হয়নি';
  const config = getStatusStyle(safeStatus);
  const Icon = config.icon;

  const isSmall = size === 'sm';

  return (
    <span
      className={`inline-flex items-center space-x-1.5 rounded-lg border font-medium font-['Hind_Siliguri',_sans-serif] ${
        config.bg
      } ${isSmall ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      <Icon className={isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{safeStatus}</span>
    </span>
  );
};
