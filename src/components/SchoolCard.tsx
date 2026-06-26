'use client';

import Link from 'next/link';
import { MapPin, Users, Trophy } from 'lucide-react';
import type { SchoolData } from '@/data/schools';

interface Props {
  school: SchoolData;
  distance?: number;
  compact?: boolean;
}

export default function SchoolCard({ school, distance, compact }: Props) {
  const initials = school.shortName
    .split(' ')
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('') || school.shortName.slice(0, 2).toUpperCase();

  return (
    <Link href={`/school/${school.id}`} className="block group">
      <div className={`flex items-center gap-3 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 transition-all duration-200 group-active:scale-[0.98] ${compact ? 'p-3' : 'p-4'}`}>
        {/* School avatar */}
        <div
          className={`rounded-xl flex items-center justify-center font-black text-white shrink-0 ${compact ? 'w-12 h-12 text-sm' : 'w-14 h-14 text-base'}`}
          style={{ background: `linear-gradient(135deg, ${school.primaryColor}, ${school.secondaryColor === '#FFFFFF' ? school.primaryColor + 'cc' : school.secondaryColor})` }}
        >
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-gray-900 leading-tight line-clamp-1 ${compact ? 'text-sm' : 'text-sm'}`}>{school.shortName}</h3>
          {!compact && <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{school.name}</p>}

          <div className="flex items-center gap-1 mt-1 text-gray-500 text-xs">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">
              {school.city}, {school.state}
              {distance != null && <span className="ml-1 font-semibold text-indigo-500">· {Math.round(distance)} mi</span>}
            </span>
          </div>

          {!compact && (
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${school.ownership === 'public' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}`}>
                {school.ownership === 'public' ? 'Public' : 'Private'}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-gray-500">
                <Users className="w-3 h-3" />
                {school.enrollment.toLocaleString()}
              </span>
              <span className="text-[11px] text-gray-500">{school.admissionRate}% admit</span>
              {school.ncaaDivision !== 'None' && (
                <span className="flex items-center gap-1 text-[11px] text-amber-600 font-semibold">
                  <Trophy className="w-3 h-3" />
                  {school.ncaaSubdivision ?? school.ncaaDivision}
                </span>
              )}
            </div>
          )}
        </div>

        <svg className="w-4 h-4 text-gray-300 group-hover:text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
