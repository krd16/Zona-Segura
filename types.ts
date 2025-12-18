export enum ViewState {
  HOME = 'HOME',
  REPORT_FLOW = 'REPORT_FLOW',
  RESOURCES = 'RESOURCES',
  TIME_CAPSULE = 'TIME_CAPSULE',
  SUCCESS = 'SUCCESS',
  AUTH = 'AUTH',
  HISTORY = 'HISTORY'
}

export enum UserRole {
  VICTIM = 'VICTIM',
  WITNESS = 'WITNESS',
  FAMILY = 'FAMILY',
  NONE = 'NONE'
}

export enum ReportType {
  PHYSICAL = 'PHYSICAL',
  VERBAL = 'VERBAL',
  CYBER = 'CYBER',
  EXCLUSION = 'EXCLUSION',
  OTHER = 'OTHER'
}

export interface ReportData {
  id: string;
  role: UserRole;
  type: ReportType | null;
  description: string;
  isAnonymous: boolean;
  school?: string;
  contactInfo?: {
    name: string;
    emailOrPhone: string;
  };
  timestamp: number;
}

export interface EvidenceItem {
  id: string;
  type: 'image' | 'text' | 'audio';
  content: string; // URL or text content
  dateAdded: number;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'legal' | 'emotional' | 'action';
  content: string;
  icon: string;
}

export type Language = 'es' | 'en' | 'fr' | 'ar' | 'de';

export interface TranslationDictionary {
  [key: string]: {
    es: string;
    en: string;
    fr: string; // French
    ar: string; // Arabic
    de: string; // German
  };
}

export interface User {
  username: string;
  pin: string; // Simple PIN for this demo instead of complex password
  school?: string;
}

export interface UserData {
  reports: ReportData[];
  timeCapsule: EvidenceItem[];
}
