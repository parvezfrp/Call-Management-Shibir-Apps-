import React from 'react';
import { FileSpreadsheet, UserCheck, Phone, School } from 'lucide-react';
import { ExcelUploadButton } from './ExcelUploadButton';

interface EmptyStateProps {
  onFileSelect: (file: File) => void;
  isLoading?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onFileSelect,
  isLoading = false
}) => {
  return (
    <div
      id="empty-state-container"
      className="flex flex-col items-center justify-center py-6 px-2 sm:px-4 text-center max-w-xl mx-auto w-full"
    >
      <div
        id="empty-state-icon-box"
        className="w-16 h-16 bg-slate-200/80 rounded-2xl flex items-center justify-center text-slate-500 mb-4 shadow-inner"
      >
        <FileSpreadsheet className="w-8 h-8 text-slate-600" />
      </div>

      <h2
        id="empty-state-title"
        className="text-xl font-bold text-slate-800 mb-0.5"
      >
        No Calling List Loaded
      </h2>

      <p
        id="empty-state-title-bengali"
        className="text-base font-semibold text-slate-600 mb-2"
      >
        কোনো কলিং লিস্ট লোড করা হয়নি
      </p>

      <p
        id="empty-state-description"
        className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-6 leading-relaxed"
      >
        আপনার এক্সেল ফাইলে থাকা নাম, স্কুলের নাম এবং মোবাইল নম্বর লোড করতে নিচের বোতামে চাপুন।
      </p>

      {/* Excel Upload Area */}
      <div className="w-full mb-6">
        <ExcelUploadButton
          onFileSelect={onFileSelect}
          isLoading={isLoading}
        />
      </div>

      {/* Structured preview placeholder guide */}
      <div
        id="empty-state-guide-box"
        className="w-full bg-white border border-slate-200/80 rounded-xl p-4 text-left shadow-xs"
      >
        <h3
          id="guide-box-title"
          className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3"
        >
          Expected Excel Columns / প্রয়োজনীয় কলামসমূহ
        </h3>

        <div className="space-y-2">
          <div
            id="guide-item-name"
            className="flex items-center space-x-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0">
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-semibold text-slate-800">Person's Name</span>
              <span className="text-slate-400 mx-1.5">•</span>
              <span className="text-slate-600">নাম / ব্যক্তির নাম</span>
            </div>
          </div>

          <div
            id="guide-item-school"
            className="flex items-center space-x-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center flex-shrink-0">
              <School className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-semibold text-slate-800">School Name</span>
              <span className="text-slate-400 mx-1.5">•</span>
              <span className="text-slate-600">স্কুল / শিক্ষা প্রতিষ্ঠানের নাম</span>
            </div>
          </div>

          <div
            id="guide-item-phone"
            className="flex items-center space-x-3 p-2.5 rounded-lg bg-slate-50 border border-slate-100"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-semibold text-slate-800">Phone Number</span>
              <span className="text-slate-400 mx-1.5">•</span>
              <span className="text-slate-600">মোবাইল নম্বর (০১৭...)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
