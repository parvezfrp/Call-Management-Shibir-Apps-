import React, { useState } from 'react';
import { ContactRecord, CallingListMetadata, CallStatus } from '../types';
import {
  Phone,
  School,
  User,
  FileSpreadsheet,
  Trash2,
  PhoneCall,
  CheckCircle2,
  X,
  PhoneOff,
  Copy,
  Check,
  AlertTriangle
} from 'lucide-react';
import { ExcelUploadButton } from './ExcelUploadButton';
import { normalizePhoneNumber, isValidPhoneNumber, getTelUri } from '../utils/phoneUtils';
import { getCurrentCallDateTime } from '../utils/dateUtils';
import { CallStatusControl } from './CallStatusControl';
import { CallStatusBadge } from './CallStatusBadge';

interface CallingListProps {
  records: ContactRecord[];
  metadata: CallingListMetadata | null;
  onClearList: () => void;
  onFileSelect: (file: File) => void;
  onUpdateRecord: (id: string, updates: Partial<ContactRecord>) => void;
  isLoading?: boolean;
  successMessage?: string | null;
  onDismissSuccess?: () => void;
}

export const CallingList: React.FC<CallingListProps> = ({
  records,
  metadata,
  onClearList,
  onFileSelect,
  onUpdateRecord,
  isLoading = false,
  successMessage,
  onDismissSuccess
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleCopyPhone = (record: ContactRecord, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const normalized = normalizePhoneNumber(record.phoneNumber);
    if (!normalized) return;

    navigator.clipboard?.writeText(normalized).then(() => {
      setCopiedId(record.id);
      setTimeout(() => setCopiedId(null), 2000);
    }).catch(err => {
      console.warn('Failed to copy phone number: ', err);
    });
  };

  const handleStatusChange = (record: ContactRecord, newStatus: CallStatus) => {
    const updates: Partial<ContactRecord> = {
      callStatus: newStatus
    };

    // If changing status, record timestamp
    if (newStatus !== 'কল করা হয়নি') {
      updates.lastCallDate = getCurrentCallDateTime();
    } else {
      updates.lastCallDate = null;
    }

    onUpdateRecord(record.id, updates);
  };

  return (
    <div id="calling-list-container" className="w-full space-y-4">
      {/* Success Notification Banner */}
      {successMessage && (
        <div
          id="upload-success-banner"
          className="flex items-center justify-between p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl shadow-xs animate-in fade-in slide-in-from-top-2 duration-300"
        >
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-bold text-emerald-900 font-['Hind_Siliguri',_sans-serif]">
                {successMessage}
              </p>
              <p className="text-xs text-emerald-700">
                মোট {records.length} জনের তথ্য প্রস্তুত ও সংরক্ষিত রয়েছে
              </p>
            </div>
          </div>
          {onDismissSuccess && (
            <button
              onClick={onDismissSuccess}
              className="p-1 rounded-lg hover:bg-emerald-100 text-emerald-600 cursor-pointer"
              title="বিজ্ঞপ্তি বন্ধ করুন"
              aria-label="বিজ্ঞপ্তি বন্ধ করুন"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Control Header & Stats Card */}
      <div
        id="calling-list-controls"
        className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="space-y-1">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span
              id="file-info-badge"
              className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-medium truncate max-w-[180px] sm:max-w-[240px]">
                {metadata?.fileName || 'list.xlsx'}
              </span>
            </span>

            <span
              id="total-count-badge"
              className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 font-['Hind_Siliguri',_sans-serif]"
            >
              মোট তালিকা: {records.length} জন
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium">
            লোড করা সময়: {metadata?.uploadedAt || new Date().toLocaleTimeString('bn-BD')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 self-end sm:self-center">
          <ExcelUploadButton
            onFileSelect={onFileSelect}
            isLoading={isLoading}
            variant="secondary"
          />

          <button
            id="btn-clear-list-open"
            onClick={() => setShowClearConfirm(true)}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-700 border border-red-200 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            title="তালিকা মুছে ফেলুন"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>তালিকা মুছুন</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal for Clearing Current List */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900 font-['Hind_Siliguri',_sans-serif]">
                তালিকা মুছে ফেলতে চান?
              </h4>
              <p className="text-xs text-slate-500 font-['Hind_Siliguri',_sans-serif] leading-relaxed">
                বর্তমান তালিকার মোট {records.length} জনের তথ্য এবং তাদের সংরক্ষিত কলের অবস্থা মুছে যাবে।
              </p>
            </div>
            <div className="flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2 px-3 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                বাতিল করুন
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearList();
                  setShowClearConfirm(false);
                }}
                className="flex-1 py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
              >
                হ্যাঁ, মুছে ফেলুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE VIEW: Compact Android Touch-Friendly Cards */}
      <div id="mobile-cards-view" className="md:hidden space-y-3.5">
        {records.map((record, index) => {
          const isValid = isValidPhoneNumber(record.phoneNumber);
          const telUri = isValid ? getTelUri(record.phoneNumber) : undefined;
          const isCopied = copiedId === record.id;
          const currentStatus = record.callStatus || 'কল করা হয়নি';

          return (
            <div
              key={record.id}
              id={`record-card-${index + 1}`}
              className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs space-y-3 transition-all"
            >
              {/* Top Header: Serial & Name */}
              <div className="flex items-center space-x-2.5">
                <div
                  id={`record-serial-${index + 1}`}
                  className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold flex-shrink-0"
                >
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <h4
                    id={`record-name-${index + 1}`}
                    className="text-base font-bold text-slate-900 font-['Hind_Siliguri',_sans-serif] leading-snug break-words"
                  >
                    {record.name}
                  </h4>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 mt-0.5">
                    <School className="w-3 h-3 text-indigo-500 flex-shrink-0" />
                    <span className="truncate">{record.schoolName}</span>
                  </div>
                </div>
              </div>

              {/* Phone Number Display & Quick Copy */}
              <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
                <div className="flex items-center space-x-2">
                  <span className="text-base">📱</span>
                  <span
                    id={`record-phone-${index + 1}`}
                    className={`font-mono text-sm tracking-wide font-semibold ${
                      isValid ? 'text-slate-800' : 'text-slate-400 italic'
                    }`}
                  >
                    {record.phoneNumber || 'নম্বর নেই'}
                  </span>
                </div>

                {isValid && (
                  <button
                    type="button"
                    onClick={(e) => handleCopyPhone(record, e)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 active:bg-slate-300/60 transition-colors cursor-pointer"
                    title="নম্বর কপি করুন"
                    aria-label={`কপি করুন ${record.phoneNumber}`}
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                )}
              </div>

              {/* Prominent Call Button */}
              {isValid && telUri ? (
                <a
                  id={`btn-call-mobile-${index + 1}`}
                  href={telUri}
                  role="button"
                  aria-label={`কল করুন: ${record.name}, নম্বর: ${record.phoneNumber}`}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center space-x-2 cursor-pointer font-['Hind_Siliguri',_sans-serif]"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>📞 কল করুন</span>
                </a>
              ) : (
                <div
                  id={`btn-call-disabled-mobile-${index + 1}`}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 font-medium text-xs flex items-center justify-center space-x-1.5 cursor-not-allowed select-none font-['Hind_Siliguri',_sans-serif]"
                >
                  <PhoneOff className="w-3.5 h-3.5" />
                  <span>নম্বর নেই / ডায়াল করা সম্ভব নয়</span>
                </div>
              )}

              {/* Compact Call Status Control with Save Button */}
              <div className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-2.5">
                <div className="text-[11px] font-bold text-slate-600 mb-1.5 font-['Hind_Siliguri',_sans-serif]">
                  কলের অবস্থা (Call Status):
                </div>
                <CallStatusControl
                  id={`status-ctrl-mobile-${record.id}`}
                  currentStatus={currentStatus}
                  lastCallDate={record.lastCallDate}
                  onSaveStatus={(newStatus) => handleStatusChange(record, newStatus)}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* DESKTOP VIEW: Clean Structured Data Table */}
      <div
        id="desktop-table-view"
        className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th scope="col" className="px-4 py-3.5 text-center w-12">
                  #
                </th>
                <th scope="col" className="px-4 py-3.5 w-64">
                  নাম ও স্কুল
                </th>
                <th scope="col" className="px-4 py-3.5 w-56">
                  ফোন নম্বর ও কল
                </th>
                <th scope="col" className="px-4 py-3.5">
                  কলের অবস্থা ও সেভ (Call Status)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((record, index) => {
                const isValid = isValidPhoneNumber(record.phoneNumber);
                const telUri = isValid ? getTelUri(record.phoneNumber) : undefined;
                const isCopied = copiedId === record.id;
                const currentStatus = record.callStatus || 'কল করা হয়নি';

                return (
                  <tr
                    key={record.id}
                    id={`table-row-${index + 1}`}
                    className="hover:bg-slate-50/80 transition-colors align-middle"
                  >
                    <td className="px-4 py-3.5 text-center text-xs font-bold text-slate-500">
                      {index + 1}
                    </td>

                    {/* Name & School */}
                    <td className="px-4 py-3.5">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-semibold flex-shrink-0">
                            <User className="w-3 h-3" />
                          </div>
                          <span className="font-bold text-slate-900 font-['Hind_Siliguri',_sans-serif]">
                            {record.name}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5 text-xs text-slate-500 pl-8">
                          <School className="w-3 h-3 text-indigo-500 flex-shrink-0" />
                          <span className="truncate">{record.schoolName}</span>
                        </div>
                      </div>
                    </td>

                    {/* Phone & Call Button */}
                    <td className="px-4 py-3.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center space-x-1.5">
                          <Phone className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span
                            className={`font-mono text-xs font-semibold ${
                              isValid ? 'text-slate-800' : 'text-slate-400 italic'
                            }`}
                          >
                            {record.phoneNumber || '—'}
                          </span>
                          {isValid && (
                            <button
                              type="button"
                              onClick={(e) => handleCopyPhone(record, e)}
                              className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                              title="নম্বর কপি করুন"
                            >
                              {isCopied ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          )}
                        </div>

                        {isValid && telUri ? (
                          <a
                            id={`btn-call-desktop-${index + 1}`}
                            href={telUri}
                            role="button"
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer font-['Hind_Siliguri',_sans-serif]"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>📞 কল করুন</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-400 text-xs font-medium">
                            <PhoneOff className="w-3 h-3" />
                            <span>নম্বর নেই</span>
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Call Status & Save Control */}
                    <td className="px-4 py-3.5 max-w-sm">
                      <CallStatusControl
                        id={`status-ctrl-desktop-${record.id}`}
                        currentStatus={currentStatus}
                        lastCallDate={record.lastCallDate}
                        onSaveStatus={(newStatus) => handleStatusChange(record, newStatus)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
