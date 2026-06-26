'use client';

import type { VisitNote } from './types';

const KEY = 'campus-tour-visits';

export function getAllVisits(): VisitNote[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function getVisit(schoolId: string): VisitNote | null {
  return getAllVisits().find((v) => v.schoolId === schoolId) ?? null;
}

export function saveVisit(note: VisitNote): void {
  const all = getAllVisits().filter((v) => v.schoolId !== note.schoolId);
  localStorage.setItem(KEY, JSON.stringify([...all, { ...note, updatedAt: new Date().toISOString() }]));
}

export function deleteVisit(schoolId: string): void {
  const all = getAllVisits().filter((v) => v.schoolId !== schoolId);
  localStorage.setItem(KEY, JSON.stringify(all));
}
