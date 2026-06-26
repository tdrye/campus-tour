import type { School } from './types';
import { lookupNcaa } from '@/data/ncaa-data';

const BASE = 'https://api.collegescorecard.ed.gov/v1/schools';

const FIELDS = [
  'id',
  'school.name',
  'school.city',
  'school.state',
  'school.school_url',
  'school.ownership',
  'location.lat',
  'location.lon',
  'latest.student.size',
  'latest.admissions.admission_rate.overall',
  'latest.admissions.sat_scores.average.overall',
  'latest.admissions.sat_scores.25th_percentile.math',
  'latest.admissions.sat_scores.75th_percentile.math',
  'latest.admissions.sat_scores.25th_percentile.critical_reading',
  'latest.admissions.sat_scores.75th_percentile.critical_reading',
  'latest.admissions.act_scores.midpoint.cumulative',
  'latest.admissions.act_scores.25th_percentile.cumulative',
  'latest.admissions.act_scores.75th_percentile.cumulative',
  'latest.cost.tuition.in_state',
  'latest.cost.tuition.out_of_state',
  'latest.programs.cip_4_digit',
  'school.degrees_awarded.predominant',
  'school.carnegie_basic',
].join(',');

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function transform(raw: any): School {
  const ownership =
    raw['school.ownership'] === 1 ? 'public' : raw['school.ownership'] === 2 ? 'private' : 'for-profit';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const programs: string[] = (raw['latest.programs.cip_4_digit'] ?? []).map((p: any) => p.title).filter(Boolean);

  const school: School = {
    id: String(raw.id),
    name: raw['school.name'] ?? 'Unknown',
    city: raw['school.city'] ?? '',
    state: raw['school.state'] ?? '',
    latitude: raw['location.lat'],
    longitude: raw['location.lon'],
    websiteUrl: raw['school.school_url'],
    ownership,
    enrollment: raw['latest.student.size'],
    admissionRate: raw['latest.admissions.admission_rate.overall'],
    satAvg: raw['latest.admissions.sat_scores.average.overall'],
    sat25Math: raw['latest.admissions.sat_scores.25th_percentile.math'],
    sat75Math: raw['latest.admissions.sat_scores.75th_percentile.math'],
    sat25Read: raw['latest.admissions.sat_scores.25th_percentile.critical_reading'],
    sat75Read: raw['latest.admissions.sat_scores.75th_percentile.critical_reading'],
    actMidpoint: raw['latest.admissions.act_scores.midpoint.cumulative'],
    act25: raw['latest.admissions.act_scores.25th_percentile.cumulative'],
    act75: raw['latest.admissions.act_scores.75th_percentile.cumulative'],
    inStateTuition: raw['latest.cost.tuition.in_state'],
    outStateTuition: raw['latest.cost.tuition.out_of_state'],
    programs,
    ncaa: lookupNcaa(raw['school.name'] ?? ''),
  };
  return school;
}

async function apiGet(params: Record<string, string | number>) {
  const apiKey = process.env.COLLEGE_SCORECARD_API_KEY;
  if (!apiKey) throw new Error('COLLEGE_SCORECARD_API_KEY not set');

  const qs = new URLSearchParams({
    api_key: apiKey,
    fields: FIELDS,
    per_page: '100',
    ...Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])),
  });

  const res = await fetch(`${BASE}?${qs}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`College Scorecard API error: ${res.status}`);
  return res.json();
}

export async function getNearbySchools(lat: number, lng: number, radiusMiles: number): Promise<School[]> {
  const delta = radiusMiles / 69;
  const lngDelta = delta / Math.cos((lat * Math.PI) / 180);
  const data = await apiGet({
    'school.degrees_awarded.predominant__range': '3..4',
    'location.lat__range': `${lat - delta}..${lat + delta}`,
    'location.lon__range': `${lng - lngDelta}..${lng + lngDelta}`,
    sort: 'latest.student.size:desc',
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data.results ?? []).map(transform);
}

export async function getSchoolById(id: string): Promise<School | null> {
  const data = await apiGet({ id });
  const result = data.results?.[0];
  return result ? transform(result) : null;
}

export async function searchSchools(query: string, lat?: number, lng?: number, radiusMiles?: number): Promise<School[]> {
  const params: Record<string, string | number> = {
    'school.name': query,
    'school.degrees_awarded.predominant__range': '3..4',
    sort: 'latest.student.size:desc',
  };

  if (lat !== undefined && lng !== undefined && radiusMiles) {
    const delta = radiusMiles / 69;
    const lngDelta = delta / Math.cos((lat * Math.PI) / 180);
    params['location.lat__range'] = `${lat - delta}..${lat + delta}`;
    params['location.lon__range'] = `${lng - lngDelta}..${lng + lngDelta}`;
  }

  const data = await apiGet(params);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data.results ?? []).map(transform);
}
