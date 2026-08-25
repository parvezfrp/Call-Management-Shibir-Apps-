/**
 * Types and interfaces for Calling List Manager
 */

export type CallStatus =
  | 'কল করা হয়নি'
  | 'কল রিসিভ করেছে'
  | 'কল রিসিভ করেনি'
  | 'ফোন বন্ধ'
  | 'ব্যস্ত'
  | 'পরে কল করতে হবে'
  | 'অন্যান্য';

export const ALL_CALL_STATUSES: CallStatus[] = [
  'কল করা হয়নি',
  'কল রিসিভ করেছে',
  'কল রিসিভ করেনি',
  'ফোন বন্ধ',
  'ব্যস্ত',
  'পরে কল করতে হবে',
  'অন্যান্য'
];

export interface ContactRecord {
  id: string;
  name: string;
  schoolName: string;
  phoneNumber: string;
  callStatus: CallStatus;
  lastCallDate?: string | null;
  notes?: string;
  // Legacy / metadata support
  status?: string;
  callCount?: number;
  lastCalledAt?: string;
}

export interface CallingListMetadata {
  fileName?: string;
  uploadedAt?: string;
  totalRecords: number;
  completedCalls: number;
}
