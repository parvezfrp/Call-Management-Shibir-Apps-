/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { EmptyState } from './components/EmptyState';
import { CallingList } from './components/CallingList';
import { PermanentList } from './components/PermanentList';
import { SplashScreen } from './components/SplashScreen';
import { NavigationDrawer, ActiveTabType } from './components/NavigationDrawer';
import { parseExcelFile } from './utils/excelParser';
import {
  getCurrentRecords,
  saveCurrentRecords,
  getCurrentMetadata,
  saveCurrentMetadata,
  clearCurrentStorage,
  getPermanentRecords,
  savePermanentRecords,
  getPermanentMetadata,
  savePermanentMetadata,
  clearPermanentStorage
} from './utils/storage';
import { ContactRecord, CallingListMetadata } from './types';
import { Loader2, AlertCircle, X } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [records, setRecords] = useState<ContactRecord[]>([]);
  const [metadata, setMetadata] = useState<CallingListMetadata | null>(null);
  
  // Permanent Storage State
  const [permanentRecords, setPermanentRecords] = useState<ContactRecord[]>([]);
  const [permanentMetadata, setPermanentMetadata] = useState<CallingListMetadata | null>(null);

  // UI State
  const [activeTab, setActiveTab] = useState<ActiveTabType>('current');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load current and permanent records on initial mount to persist across browser refresh
  useEffect(() => {
    // 1. Current list from storage
    const storedCurrent = getCurrentRecords();
    const storedCurrentMeta = getCurrentMetadata();
    if (storedCurrent && storedCurrent.length > 0) {
      setRecords(storedCurrent);
      setMetadata(storedCurrentMeta);
    }

    // 2. Permanent list from storage
    const storedPermanent = getPermanentRecords();
    const storedPermanentMeta = getPermanentMetadata();
    if (storedPermanent && storedPermanent.length > 0) {
      setPermanentRecords(storedPermanent);
      setPermanentMetadata(storedPermanentMeta);
    }
  }, []);

  const handleFileSelect = async (file: File) => {
    setIsLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const result = await parseExcelFile(file);

      if (result.success && result.records.length > 0) {
        const newMetadata: CallingListMetadata = {
          fileName: result.fileName,
          uploadedAt: new Date().toLocaleTimeString('bn-BD', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }),
          totalRecords: result.records.length,
          completedCalls: 0
        };

        // Update current records and persist
        setRecords(result.records);
        setMetadata(newMetadata);
        saveCurrentRecords(result.records);
        saveCurrentMetadata(newMetadata);

        // Update permanent records and persist
        setPermanentRecords(result.records);
        setPermanentMetadata(newMetadata);
        savePermanentRecords(result.records);
        savePermanentMetadata(newMetadata);

        setSuccessMessage('Excel ফাইল সফলভাবে লোড হয়েছে এবং স্থায়ী তালিকায় সংরক্ষিত হয়েছে');
      } else {
        setErrorMessage(
          result.errorMessage || 'Excel ফাইল থেকে কোনো তথ্য পড়া যায়নি।'
        );
      }
    } catch (err) {
      console.error('Unexpected error parsing excel:', err);
      setErrorMessage(
        'একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে ফাইলটি পুনরায় পরীক্ষা করুন।'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Update a single contact record in the current list
  const handleUpdateRecord = (id: string, updates: Partial<ContactRecord>) => {
    setRecords((prev) => {
      const updated = prev.map((rec) =>
        rec.id === id ? { ...rec, ...updates } : rec
      );
      saveCurrentRecords(updated);
      return updated;
    });

    // Also sync the update with permanent list if the same record exists
    setPermanentRecords((prev) => {
      const exists = prev.some((p) => p.id === id);
      if (exists) {
        const updatedPermanent = prev.map((rec) =>
          rec.id === id ? { ...rec, ...updates } : rec
        );
        savePermanentRecords(updatedPermanent);
        return updatedPermanent;
      }
      return prev;
    });
  };

  // Update a single contact record in the permanent list
  const handleUpdatePermanentRecord = (id: string, updates: Partial<ContactRecord>) => {
    setPermanentRecords((prev) => {
      const updated = prev.map((rec) =>
        rec.id === id ? { ...rec, ...updates } : rec
      );
      savePermanentRecords(updated);
      return updated;
    });

    // Also sync to current list if identical record exists in current list
    setRecords((prev) => {
      const exists = prev.some((p) => p.id === id);
      if (exists) {
        const updatedCurrent = prev.map((rec) =>
          rec.id === id ? { ...rec, ...updates } : rec
        );
        saveCurrentRecords(updatedCurrent);
        return updatedCurrent;
      }
      return prev;
    });
  };

  const handleClearCurrentList = () => {
    clearCurrentStorage();
    setRecords([]);
    setMetadata(null);
    setErrorMessage(null);
    setSuccessMessage(null);
  };

  const handleClearPermanentList = () => {
    clearPermanentStorage();
    setPermanentRecords([]);
    setPermanentMetadata(null);
  };

  const handleSyncWithCurrentList = () => {
    if (records.length > 0) {
      setPermanentRecords(records);
      setPermanentMetadata(metadata);
      savePermanentRecords(records);
      savePermanentMetadata(metadata);
      setSuccessMessage('স্থায়ী তালিকা সফলভাবে বর্তমান তালিকার সাথে সিঙ্ক করা হয়েছে');
    }
  };

  const currentDisplayCount =
    activeTab === 'permanent' ? permanentRecords.length : records.length;

  const isCurrentEmpty =
    activeTab === 'permanent'
      ? permanentRecords.length === 0
      : records.length === 0 && !isLoading;

  return (
    <>
      {/* Animated Bengali Splash Screen (Untouched) */}
      {showSplash && (
        <SplashScreen
          durationMs={3500}
          onFinish={() => setShowSplash(false)}
        />
      )}

      {/* Sliding Navigation Drawer */}
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setErrorMessage(null);
          setSuccessMessage(null);
        }}
        currentCount={records.length}
        permanentCount={permanentRecords.length}
      />

      {/* Main Application Layout */}
      <Layout
        activeCount={currentDisplayCount}
        activeTab={activeTab}
        onOpenMenu={() => setIsDrawerOpen(true)}
        isEmpty={isCurrentEmpty}
      >
        {/* Loading Indicator */}
        {isLoading && (
          <div
            id="excel-loading-state"
            className="flex flex-col items-center justify-center py-12 px-4 text-center my-auto space-y-4 animate-in fade-in duration-200"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-sm">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
            <div className="space-y-1">
              <p
                id="loading-text-bengali"
                className="text-lg font-bold text-slate-800 font-['Hind_Siliguri',_sans-serif]"
              >
                Excel ফাইল পড়া হচ্ছে...
              </p>
              <p className="text-xs text-slate-500">
                অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন
              </p>
            </div>
          </div>
        )}

        {/* Error Alert Box */}
        {errorMessage && !isLoading && (
          <div
            id="excel-error-banner"
            className="mb-4 p-4 bg-red-50 border border-red-200 text-red-900 rounded-xl shadow-xs flex items-start justify-between gap-3 animate-in fade-in duration-200"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-red-900 font-['Hind_Siliguri',_sans-serif]">
                  ফাইল লোড করতে সমস্যা হয়েছে
                </p>
                <p className="text-red-700 mt-0.5 leading-relaxed font-['Hind_Siliguri',_sans-serif]">
                  {errorMessage}
                </p>
              </div>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="p-1 rounded-lg hover:bg-red-100 text-red-600 cursor-pointer flex-shrink-0"
              title="বিজ্ঞপ্তি বন্ধ করুন"
              aria-label="বিজ্ঞপ্তি বন্ধ করুন"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* VIEW 1: Current Upload View */}
        {activeTab === 'current' && !isLoading && (
          <>
            {records.length === 0 ? (
              <EmptyState
                onFileSelect={handleFileSelect}
                isLoading={isLoading}
              />
            ) : (
              <CallingList
                records={records}
                metadata={metadata}
                onClearList={handleClearCurrentList}
                onFileSelect={handleFileSelect}
                onUpdateRecord={handleUpdateRecord}
                isLoading={isLoading}
                successMessage={successMessage}
                onDismissSuccess={() => setSuccessMessage(null)}
              />
            )}
          </>
        )}

        {/* VIEW 2: Permanent Calling List View (স্থায়ী তালিকা) */}
        {activeTab === 'permanent' && !isLoading && (
          <PermanentList
            records={permanentRecords}
            metadata={permanentMetadata}
            onClearPermanentList={handleClearPermanentList}
            onNavigateToUpload={() => setActiveTab('current')}
            onUpdateRecord={handleUpdatePermanentRecord}
            onSyncWithCurrentList={handleSyncWithCurrentList}
            hasCurrentUploadData={records.length > 0}
          />
        )}
      </Layout>
    </>
  );
}
