import * as XLSX from 'xlsx';
import { ContactRecord } from '../types';

import { convertBengaliDigits } from './phoneUtils';

export interface ParseResult {
  success: boolean;
  records: ContactRecord[];
  fileName: string;
  errorMessage?: string;
}

// Normalized keyword matching for flexible column detection
const NAME_KEYWORDS = [
  'নাম', 'ব্যক্তির নাম', 'শিক্ষার্থীর নাম', 'সদস্যের নাম', 'নামঃ', 'নাম:',
  'name', 'person name', 'student name', 'full name', 'fullname', 'person', 'contact name'
];

const SCHOOL_KEYWORDS = [
  'স্কুল', 'স্কুলের নাম', 'বিদ্যালয়', 'বিদ্যালয়ের নাম', 'শিক্ষা প্রতিষ্ঠান', 'প্রতিষ্ঠান', 'কলেজ', 'মাদরাসা', 'মাদ্রাসা',
  'school', 'school name', 'schoolname', 'institute', 'institution', 'college', 'madrasah', 'organization'
];

const PHONE_KEYWORDS = [
  'ফোন', 'ফোন নম্বর', 'ফোন নাম্বার', 'মোবাইল', 'মোবাইল নম্বর', 'মোবাইল নাম্বার', 'যোগাযোগ',
  'phone', 'phone number', 'phonenumber', 'phone no', 'phoneno', 'mobile', 'mobile number', 'mobilenumber', 'mobile no', 'contact', 'contact no', 'contact number'
];

function normalizeHeader(val: unknown): string {
  if (val === null || val === undefined) return '';
  return String(val)
    .toLowerCase()
    .replace(/[\s_\-–—:;।]/g, '')
    .trim();
}

function matchesKeywords(headerVal: string, keywords: string[]): boolean {
  const norm = normalizeHeader(headerVal);
  if (!norm) return false;
  
  return keywords.some(kw => {
    const normKw = normalizeHeader(kw);
    return norm === normKw || norm.includes(normKw) || normKw.includes(norm);
  });
}

/**
 * Clean and normalize phone string while keeping leading zero, +880, spaces, etc.
 */
function cleanPhoneNumber(val: unknown): string {
  if (val === null || val === undefined) return '';
  let str = convertBengaliDigits(String(val).trim());
  
  // If Excel stored it as a 10-digit number like 1712345678, add the leading 0 for BD numbers
  if (/^[1-9]\d{9}$/.test(str)) {
    str = '0' + str;
  }
  
  return str;
}

export async function parseExcelFile(file: File): Promise<ParseResult> {
  const fileExt = file.name.split('.').pop()?.toLowerCase();
  
  // Validate extension
  if (fileExt !== 'xlsx' && fileExt !== 'xls') {
    return {
      success: false,
      records: [],
      fileName: file.name,
      errorMessage: 'শুধুমাত্র .xlsx বা .xls ফাইল গ্রহণযোগ্য (Only .xlsx or .xls files are supported).'
    };
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, {
      type: 'array',
      raw: false, // Reads formatted strings to preserve leading zeros
      cellText: true,
      cellDates: true
    });

    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      return {
        success: false,
        records: [],
        fileName: file.name,
        errorMessage: 'Excel ফাইলটি খালি অথবা এতে কোনো শিট (Sheet) নেই।'
      };
    }

    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];

    if (!worksheet) {
      return {
        success: false,
        records: [],
        fileName: file.name,
        errorMessage: 'Excel শিট থেকে কোনো তথ্য পড়া যায়নি।'
      };
    }

    // Convert sheet to array of rows (matrix)
    const rawRows: unknown[][] = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      raw: false,
      defval: ''
    });

    if (!rawRows || rawRows.length === 0) {
      return {
        success: false,
        records: [],
        fileName: file.name,
        errorMessage: 'Excel ফাইলটিতে কোনো ডেটা নেই (The Excel file is empty).'
      };
    }

    // Find the header row (look within first 10 rows)
    let headerRowIndex = -1;
    let nameColIdx = -1;
    let schoolColIdx = -1;
    let phoneColIdx = -1;

    for (let r = 0; r < Math.min(rawRows.length, 10); r++) {
      const row = rawRows[r];
      if (!Array.isArray(row)) continue;

      let foundName = -1;
      let foundSchool = -1;
      let foundPhone = -1;

      row.forEach((cell, cIdx) => {
        const cellStr = String(cell || '').trim();
        if (!cellStr) return;

        if (foundName === -1 && matchesKeywords(cellStr, NAME_KEYWORDS)) {
          foundName = cIdx;
        } else if (foundSchool === -1 && matchesKeywords(cellStr, SCHOOL_KEYWORDS)) {
          foundSchool = cIdx;
        } else if (foundPhone === -1 && matchesKeywords(cellStr, PHONE_KEYWORDS)) {
          foundPhone = cIdx;
        }
      });

      // If we found at least 2 key columns (e.g. name + phone or name + school), choose this row
      if (foundName !== -1 && (foundPhone !== -1 || foundSchool !== -1)) {
        headerRowIndex = r;
        nameColIdx = foundName;
        schoolColIdx = foundSchool;
        phoneColIdx = foundPhone;
        break;
      }
    }

    // Fallback: if no explicit header row matched, but there are 3 columns, assume col 0 = name, 1 = school, 2 = phone
    if (headerRowIndex === -1) {
      const firstRow = rawRows[0];
      if (firstRow && firstRow.length >= 2) {
        headerRowIndex = 0;
        nameColIdx = 0;
        schoolColIdx = 1;
        phoneColIdx = firstRow.length > 2 ? 2 : -1;
      }
    }

    // If required columns still not found
    if (nameColIdx === -1 && phoneColIdx === -1) {
      return {
        success: false,
        records: [],
        fileName: file.name,
        errorMessage: 'প্রয়োজনীয় কলাম চিহ্নিত করা যায়নি। ফাইলে "নাম", "স্কুলের নাম" এবং "ফোন নম্বর" কলাম থাকতে হবে।'
      };
    }

    const records: ContactRecord[] = [];
    let serial = 1;

    for (let r = headerRowIndex + 1; r < rawRows.length; r++) {
      const row = rawRows[r];
      if (!Array.isArray(row)) continue;

      const rawName = nameColIdx !== -1 ? row[nameColIdx] : '';
      const rawSchool = schoolColIdx !== -1 ? row[schoolColIdx] : '';
      const rawPhone = phoneColIdx !== -1 ? row[phoneColIdx] : '';

      const name = String(rawName || '').trim();
      const schoolName = String(rawSchool || '').trim();
      const phoneNumber = cleanPhoneNumber(rawPhone);

      // Skip completely blank rows
      if (!name && !schoolName && !phoneNumber) {
        continue;
      }

      records.push({
        id: `contact-${serial}-${Date.now()}`,
        name: name || 'নাম পাওয়া যায়নি',
        schoolName: schoolName || '—',
        phoneNumber: phoneNumber || '—',
        callStatus: 'কল করা হয়নি',
        lastCallDate: null,
        notes: '',
        status: 'pending',
        callCount: 0
      });

      serial++;
    }

    if (records.length === 0) {
      return {
        success: false,
        records: [],
        fileName: file.name,
        errorMessage: 'Excel ফাইলে কোনো বৈধ রেকর্ড পাওয়া যায়নি।'
      };
    }

    return {
      success: true,
      records,
      fileName: file.name
    };
  } catch (error) {
    console.error('Error reading Excel file:', error);
    return {
      success: false,
      records: [],
      fileName: file.name,
      errorMessage: 'Excel ফাইলটি পড়তে সমস্যা হয়েছে। অনুগ্রহ করে ফাইলটি সঠিক ফরম্যাটে আছে কিনা যাচাই করুন।'
    };
  }
}
