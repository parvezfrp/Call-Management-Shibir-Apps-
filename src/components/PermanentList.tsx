import React, { useState, useMemo } from 'react';
import { ContactRecord, CallingListMetadata, CallStatus } from '../types';
import {
  Phone,
  School,
  User,
  Database,
  Trash2,
  PhoneCall,
  PhoneOff,
  Copy,
  Check,
  Search,
  FileSpreadsheet,
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { normalizePhoneNumber, isValidPhoneNumber, getTelUri } from '../utils/phoneUtils';
import { getCurrentCallDateTime } from '../utils/dateUtils';
import { CallStatusControl } from './CallStatusControl';
import { CallStatusBadge } from './CallStatusBadge';

interface PermanentListProps {
  records: ContactRecord[];
  metadata: CallingListMetadata | null;
  onClearPermanentList: () => void;
  onNavigateToUpload: () => void;
  onUpdateRecord: (id: string, updates: Partial<ContactRecord>) => void;
  onSyncWithCurrentList?: () => void;
  hasCurrentUploadData?: boolean;
}

export const PermanentList: React.FC<PermanentListProps> = ({
  records,
  metadata,
  onClearPermanentList,
  onNavigateToUpload,
  onUpdateRecord,
  onSyncWithCurrentList,
  hasCurrentUploadData = false
}) => {
  const [searchQuery, setSearchQuery] = useState('');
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
      console.warn('Failed to copy phone number:', err);
    });
  };

  const handleStatusChange = (record: ContactRecord, newStatus: CallStatus) => {
    const updates: Partial<ContactRecord> = {
      callStatus: newStatus
    };

    if (newStatus !== 'কল করা হয়নি') {
      updates.lastCallDate = getCurrentCallDateTime();
    } else {
      updates.lastCallDate = null;
    }

    onUpdateRecord(record.id, updates);
  };

  // Search filter without notes
  const filteredRecords = useMemo(() => {
    if (!searchQuery.trim()) return records;
    const q = searchQuery.toLowerCase().trim();
    return records.filter(r =>
      (r.name && r.name.toLowerCase().includes(q)) ||
      (r.schoolName && r.schoolName.toLowerCase().includes(q)) ||
      (r.phoneNumber && r.phoneNumber.includes(q)) ||
      (r.callStatus && r.callStatus.includes(q))
    );
  }, [records, searchQuery]);

  if (records.length === 0) {
    return (
      <div
        id="permanent-empty-state"
        className="flex flex-col items-center justify-center py-10 px-4 text-center max-w-lg mx-auto w-full my-auto"
      >
        <div
          id="permanent-empty-icon"
          className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center text-emerald-600 mb-4 shadow-sm"
        >
          <Database className="w-8 h-8" />
        </div>

        <h2 className="text-xl font-bold text-slate-800 mb-1">
          স্থায়ী তালিকায় কোনো তথ্য নেই
        </h2>

        <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6 leading-relaxed font-['Hind_Siliguri',_sans-serif]">
          এক্সেলে ফাইল আপলোড করলে তথ্যগুলো স্বয়ংক্রিয়ভাবে এই স্থায়ী তালিকায় সংরক্ষিত হবে এবং আপনি যেকোনো সময় এখান থেকে সরাসরি কল করতে ও কলের অবস্থা আপডেট করতে পারবেন।
        </p>

        <button
          type="button"
          id="btn-go-upload"
          onClick={onNavigateToUpload}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer font-['Hind_Siliguri',_sans-serif]"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Excel আপলোড করতে যান</span>
        </button>
      </div>
    );
  }

  return (
    <div id="permanent-list-container" className="w-full space-y-4">
      {/* Permanent List Header Banner */}
      <div
        id="permanent-banner"
        className="bg-emerald-950 text-white rounded-2xl p-4 sm:p-5 shadow-sm border border-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-800 flex items-center justify-center text-emerald-300">
              <Database className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white font-['Hind_Siliguri',_sans-serif]">
              স্থায়ী কন্টাক্ট ডেটাবেজ
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-200 border border-emerald-700 font-mono">
              Auto-Saved
            </span>
          </div>
          <p className="text-xs text-emerald-200/80 font-['Hind_Siliguri',_sans-serif]">
            কলের অবস্থাসহ সকল তথ্য ব্রাউজারে স্থায়ীভাবে সংরক্ষিত আছে।
          </p>
        </div>

        <div className="flex items-center space-x-2 flex-wrap">
          {hasCurrentUploadData && onSyncWithCurrentList && (
            <button
              type="button"
              id="btn-sync-permanent"
              onClick={onSyncWithCurrentList}
              className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-800/90 hover:bg-emerald-700 text-emerald-100 text-xs font-semibold border border-emerald-700 transition-colors cursor-pointer"
              title="বর্তমান তালিকার সাথে সিঙ্ক করুন"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>আপডেট সিঙ্ক</span>
            </button>
          )}

          <button
            type="button"
            id="btn-open-clear-confirm"
            onClick={() => setShowClearConfirm(true)}
            className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-red-950 hover:bg-red-900 text-red-300 border border-red-800 text-xs font-semibold transition-colors cursor-pointer"
            title="স্থায়ী তালিকা মুছুন"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>স্থায়ী তালিকা মুছুন</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal for Clearing Permanent List */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900 font-['Hind_Siliguri',_sans-serif]">
                স্থায়ী তালিকা মুছে ফেলতে চান?
              </h4>
              <p className="text-xs text-slate-500 font-['Hind_Siliguri',_sans-serif]">
                এই তালিকার মোট {records.length} জন ব্যক্তির কন্টাক্ট ও কলের অবস্থা ব্রাউজার মেমরি থেকে মুছে যাবে।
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
                  onClearPermanentList();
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

      {/* Search & Stats Bar */}
      <div
        id="permanent-search-bar"
        className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="permanent-search-input"
            type="text"
            placeholder="নাম, স্কুল, ফোন বা স্ট্যাটাস দিয়ে খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-['Hind_Siliguri',_sans-serif]"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end space-x-2">
          <span
            id="permanent-total-badge"
            className="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 font-['Hind_Siliguri',_sans-serif]"
          >
            মোট সংরক্ষিত: {records.length} জন
          </span>

          {searchQuery && (
            <span className="text-xs text-slate-500 font-medium font-['Hind_Siliguri',_sans-serif]">
              ফলাফল: {filteredRecords.length} জন
            </span>
          )}
        </div>
      </div>

      {/* MOBILE VIEW: Compact Cards */}
      <div id="permanent-mobile-cards" className="md:hidden space-y-3.5">
        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-slate-400 border border-slate-200">
            <p className="text-sm font-['Hind_Siliguri',_sans-serif]">
              "{searchQuery}" এর জন্য কোনো ফলাফল পাওয়া যায়নি।
            </p>
          </div>
        ) : (
          filteredRecords.map((record, index) => {
            const isValid = isValidPhoneNumber(record.phoneNumber);
            const telUri = isValid ? getTelUri(record.phoneNumber) : undefined;
            const isCopied = copiedId === record.id;
            const currentStatus = record.callStatus || 'কল করা হয়নি';

            return (
              <div
                key={record.id}
                id={`permanent-card-${index + 1}`}
                className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs space-y-3 transition-all"
              >
                {/* Header: Serial & Name */}
                <div className="flex items-center space-x-2.5">
                  <div
                    id={`permanent-serial-${index + 1}`}
                    className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center text-xs font-bold flex-shrink-0"
                  >
                    {index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4
                      id={`permanent-name-${index + 1}`}
                      className="text-base font-bold text-slate-900 font-['Hind_Siliguri',_sans-serif] leading-snug break-words"
                    >
                      {record.name}
                    </h4>
                    <div className="flex items-center space-x-1.5 text-xs text-slate-500 mt-0.5">
                      <School className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                      <span className="truncate">{record.schoolName}</span>
                    </div>
                  </div>
                </div>

                {/* Phone Number Display & Quick Copy */}
                <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-base">📱</span>
                    <span
                      id={`permanent-phone-${index + 1}`}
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
                    id={`btn-permanent-call-mobile-${index + 1}`}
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
                    id={`btn-permanent-call-disabled-${index + 1}`}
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
                    id={`permanent-status-ctrl-mobile-${record.id}`}
                    currentStatus={currentStatus}
                    lastCallDate={record.lastCallDate}
                    onSaveStatus={(newStatus) => handleStatusChange(record, newStatus)}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* DESKTOP VIEW: Clean Table */}
      <div
        id="permanent-desktop-table"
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
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-400 font-['Hind_Siliguri',_sans-serif]">
                    কোনো তথ্য খুঁজে পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record, index) => {
                  const isValid = isValidPhoneNumber(record.phoneNumber);
                  const telUri = isValid ? getTelUri(record.phoneNumber) : undefined;
                  const isCopied = copiedId === record.id;
                  const currentStatus = record.callStatus || 'কল করা হয়নি';

                  return (
                    <tr
                      key={record.id}
                      id={`permanent-row-${index + 1}`}
                      className="hover:bg-slate-50/80 transition-colors align-middle"
                    >
                      <td className="px-4 py-3.5 text-center text-xs font-bold text-slate-500">
                        {index + 1}
                      </td>

                      {/* Name & School */}
                      <td className="px-4 py-3.5">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-semibold flex-shrink-0">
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
                              id={`btn-permanent-call-desktop-${index + 1}`}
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
                          id={`permanent-status-ctrl-desktop-${record.id}`}
                          currentStatus={currentStatus}
                          lastCallDate={record.lastCallDate}
                          onSaveStatus={(newStatus) => handleStatusChange(record, newStatus)}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
