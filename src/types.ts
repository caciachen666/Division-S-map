export type Weekday = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';

export type MeetingMode = '线上' | '线下';

export type District = 'S1' | 'S2' | 'S3' | 'S4' | 'S5';

export type Language = '中文' | '英文' | '双语';

export interface Club {
  id: string;
  name: string;
  englishName: string;
  weekday: Weekday;
  time: string;
  location: string;
  district: District;
  mode: MeetingMode;
  language: Language;
  poster: string;
  logo: string;
  description: string;
  contact: string;
  phone: string;
  registerLink: string;
}

export interface WeekdayInfo {
  key: Weekday;
  label: string;
  labelEn: string;
  index: number;
}

export interface DistrictInfo {
  key: District;
  label: string;
  labelEn: string;
}

export interface LanguageInfo {
  key: Language;
  label: string;
}
