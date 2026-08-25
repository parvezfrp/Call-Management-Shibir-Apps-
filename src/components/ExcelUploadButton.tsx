import React, { useRef } from 'react';
import { Upload, FileSpreadsheet, AlertCircle } from 'lucide-react';

interface ExcelUploadButtonProps {
  onFileSelect: (file: File) => void;
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'compact';
  className?: string;
}

export const ExcelUploadButton: React.FC<ExcelUploadButtonProps> = ({
  onFileSelect,
  isLoading = false,
  variant = 'primary',
  className = ''
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // Reset input to allow selecting the same file again if needed
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoading) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  if (variant === 'compact') {
    return (
      <>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx, .xls, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          onChange={handleFileChange}
          className="hidden"
          id="excel-file-input-compact"
        />
        <button
          id="btn-upload-compact"
          onClick={handleButtonClick}
          disabled={isLoading}
          className={`inline-flex items-center justify-center space-x-2 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-semibold shadow-xs transition-colors disabled:opacity-50 cursor-pointer ${className}`}
        >
          <Upload className="w-4 h-4" />
          <span>Excel আপলোড</span>
        </button>
      </>
    );
  }

  if (variant === 'secondary') {
    return (
      <>
        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx, .xls, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          onChange={handleFileChange}
          className="hidden"
          id="excel-file-input-secondary"
        />
        <button
          id="btn-upload-secondary"
          onClick={handleButtonClick}
          disabled={isLoading}
          className={`inline-flex items-center justify-center space-x-2 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 active:bg-slate-100 text-slate-700 text-sm font-semibold shadow-xs transition-colors disabled:opacity-50 cursor-pointer ${className}`}
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
          <span>নতুন Excel ফাইল</span>
        </button>
      </>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx, .xls, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
        onChange={handleFileChange}
        className="hidden"
        id="excel-file-input-main"
      />
      <div
        id="excel-drop-zone"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={handleButtonClick}
        className="group relative border-2 border-dashed border-blue-300 hover:border-blue-500 bg-blue-50/60 hover:bg-blue-50/90 rounded-2xl p-6 transition-all duration-200 cursor-pointer text-center flex flex-col items-center justify-center space-y-3"
      >
        <div
          id="upload-icon-container"
          className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform"
        >
          <Upload className="w-7 h-7" />
        </div>

        <div>
          <p id="upload-primary-text" className="text-base font-bold text-slate-800 font-['Hind_Siliguri',_sans-serif]">
            Excel ফাইল আপলোড করুন
          </p>
          <p id="upload-sub-text" className="text-xs text-slate-500 mt-0.5">
            .xlsx বা .xls ফাইল ক্লিক করে নির্বাচন করুন অথবা ড্রপ করুন
          </p>
        </div>

        <button
          type="button"
          id="btn-browse-file"
          disabled={isLoading}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 group-hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>ফাইল বেছে নিন (Choose File)</span>
        </button>

        <p className="text-[11px] text-slate-400">
          সাপোর্ট: .xlsx, .xls (ব্রাউজারে সুরক্ষিতভাবে প্রক্রিয়া করা হয়)
        </p>
      </div>
    </div>
  );
};
