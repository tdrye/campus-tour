export interface NcaaInfo {
  division: 'Division I' | 'Division II' | 'Division III' | 'NAIA' | 'None';
  subdivision?: 'FBS' | 'FCS';
  conference: string;
  sports: string[];
}

export interface School {
  id: string;
  name: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  websiteUrl?: string;
  ownership: 'public' | 'private' | 'for-profit';
  enrollment?: number;
  admissionRate?: number;
  satAvg?: number;
  sat25Math?: number;
  sat75Math?: number;
  sat25Read?: number;
  sat75Read?: number;
  actMidpoint?: number;
  act25?: number;
  act75?: number;
  inStateTuition?: number;
  outStateTuition?: number;
  programs?: string[];
  ncaa?: NcaaInfo;
}

export interface VisitNote {
  schoolId: string;
  schoolName: string;
  schoolState: string;
  visitDate: string;
  overallRating: number;
  notes: string;
  pros: string[];
  cons: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SearchParams {
  query?: string;
  lat?: number;
  lng?: number;
  radiusMiles?: number;
}
