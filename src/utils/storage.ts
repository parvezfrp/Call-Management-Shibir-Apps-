import { ContactRecord, CallingListMetadata, CallStatus } from '../types';

const CURRENT_RECORDS_KEY = 'calling_list_current_records_v1';
const CURRENT_METADATA_KEY = 'calling_list_current_metadata_v1';
const PERMANENT_RECORDS_KEY = 'calling_list_permanent_records_v1';
const PERMANENT_METADATA_KEY = 'calling_list_permanent_metadata_v1';

function normalizeStoredRecords(parsed: unknown[]): ContactRecord[] {
  return parsed.map((item: any) => {
    const defaultStatus: CallStatus = 'কল করা হয়নি';
    return {
      id: item.id || `contact-${Date.now()}-${Math.random()}`,
      name: item.name || '',
      schoolName: item.schoolName || '',
      phoneNumber: item.phoneNumber || '',
      callStatus: item.callStatus || defaultStatus,
      lastCallDate: item.lastCallDate || null,
      notes: item.notes || '',
      status: item.status || 'pending',
      callCount: typeof item.callCount === 'number' ? item.callCount : 0,
      lastCalledAt: item.lastCalledAt || undefined
    };
  });
}

// Current Session Storage
export function getCurrentRecords(): ContactRecord[] {
  try {
    const raw = localStorage.getItem(CURRENT_RECORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? normalizeStoredRecords(parsed) : [];
  } catch (e) {
    console.error('Failed to load current records from storage', e);
    return [];
  }
}

export function saveCurrentRecords(records: ContactRecord[]): boolean {
  try {
    localStorage.setItem(CURRENT_RECORDS_KEY, JSON.stringify(records));
    return true;
  } catch (e) {
    console.error('Failed to save current records to storage', e);
    return false;
  }
}

export function getCurrentMetadata(): CallingListMetadata | null {
  try {
    const raw = localStorage.getItem(CURRENT_METADATA_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load current metadata from storage', e);
    return null;
  }
}

export function saveCurrentMetadata(meta: CallingListMetadata | null): boolean {
  try {
    if (!meta) {
      localStorage.removeItem(CURRENT_METADATA_KEY);
    } else {
      localStorage.setItem(CURRENT_METADATA_KEY, JSON.stringify(meta));
    }
    return true;
  } catch (e) {
    console.error('Failed to save current metadata to storage', e);
    return false;
  }
}

export function clearCurrentStorage(): boolean {
  try {
    localStorage.removeItem(CURRENT_RECORDS_KEY);
    localStorage.removeItem(CURRENT_METADATA_KEY);
    return true;
  } catch (e) {
    console.error('Failed to clear current storage', e);
    return false;
  }
}

// Permanent Storage
export function getPermanentRecords(): ContactRecord[] {
  try {
    const raw = localStorage.getItem(PERMANENT_RECORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? normalizeStoredRecords(parsed) : [];
  } catch (e) {
    console.error('Failed to load permanent records from storage', e);
    return [];
  }
}

export function savePermanentRecords(records: ContactRecord[]): boolean {
  try {
    localStorage.setItem(PERMANENT_RECORDS_KEY, JSON.stringify(records));
    return true;
  } catch (e) {
    console.error('Failed to save permanent records to storage', e);
    return false;
  }
}

export function getPermanentMetadata(): CallingListMetadata | null {
  try {
    const raw = localStorage.getItem(PERMANENT_METADATA_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load permanent metadata from storage', e);
    return null;
  }
}

export function savePermanentMetadata(meta: CallingListMetadata | null): boolean {
  try {
    if (!meta) {
      localStorage.removeItem(PERMANENT_METADATA_KEY);
    } else {
      localStorage.setItem(PERMANENT_METADATA_KEY, JSON.stringify(meta));
    }
    return true;
  } catch (e) {
    console.error('Failed to save permanent metadata to storage', e);
    return false;
  }
}

export function clearPermanentStorage(): boolean {
  try {
    localStorage.removeItem(PERMANENT_RECORDS_KEY);
    localStorage.removeItem(PERMANENT_METADATA_KEY);
    return true;
  } catch (e) {
    console.error('Failed to clear permanent storage', e);
    return false;
  }
}
