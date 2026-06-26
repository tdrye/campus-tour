'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, MapPin, Plus, Trash2, ChevronRight } from 'lucide-react';
import { getAllVisits, deleteVisit } from '@/lib/storage';
import type { VisitNote } from '@/lib/types';

function StarRating({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
      ))}
    </div>
  );
}

const RATING_LABELS = ['', 'Not for me', 'It was okay', 'Pretty cool!', 'Really loved it!', 'Dream school!'];

export default function VisitsPage() {
  const [visits, setVisits] = useState<VisitNote[]>([]);
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    setVisits(getAllVisits());
  }, []);

  const handleDelete = (schoolId: string) => {
    if (confirm('Remove this visit log?')) {
      deleteVisit(schoolId);
      setVisits(getAllVisits());
      setSelected((s) => { const n = new Set(s); n.delete(schoolId); return n; });
    }
  };

  const toggleSelect = (id: string) => {
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else if (n.size < 3) n.add(id);
      return n;
    });
  };

  const compareVisits = visits.filter((v) => selected.has(v.schoolId));

  return (
    <main className="flex flex-col h-full pb-16">
      {/* Header */}
      <div className="shrink-0 px-4 pt-5 pb-3 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              <span className="text-indigo-600">My</span> Visits
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">{visits.length} campus{visits.length !== 1 ? 'es' : ''} visited</p>
          </div>
          {visits.length >= 2 && (
            <button
              onClick={() => { setCompareMode((m) => !m); setSelected(new Set()); }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${compareMode ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}`}
            >
              {compareMode ? 'Done' : 'Compare'}
            </button>
          )}
        </div>

        {compareMode && (
          <p className="text-xs text-indigo-600 font-medium mt-2">
            Select up to 3 schools to compare · {selected.size} selected
          </p>
        )}
      </div>

      {/* Compare panel */}
      {compareMode && selected.size >= 2 && (
        <div className="shrink-0 bg-indigo-50 border-b border-indigo-100 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 p-3" style={{ minWidth: 'max-content' }}>
            {(['School', 'Rating', 'Pros', 'Cons'] as const).map((col) => (
              <div key={col} className={`${col === 'School' ? 'w-28' : 'w-40'}`}>
                <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2 px-1">{col}</div>
                {compareVisits.map((v) => (
                  <div key={v.schoolId} className="bg-white rounded-xl p-2 mb-2 min-h-[48px]">
                    {col === 'School' && <div className="text-xs font-bold text-gray-900 leading-tight">{v.schoolName.split(' ').slice(0, 3).join(' ')}</div>}
                    {col === 'Rating' && <StarRating rating={v.overallRating} />}
                    {col === 'Pros' && (
                      <ul className="space-y-0.5">
                        {v.pros.slice(0, 3).map((p, i) => <li key={i} className="text-[11px] text-emerald-700">+ {p}</li>)}
                      </ul>
                    )}
                    {col === 'Cons' && (
                      <ul className="space-y-0.5">
                        {v.cons.slice(0, 3).map((c, i) => <li key={i} className="text-[11px] text-rose-500">− {c}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visit list */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-3">
        {visits.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-16">
            <div className="text-5xl mb-4">🗺️</div>
            <h2 className="font-black text-gray-900 text-lg mb-2">No Visits Yet</h2>
            <p className="text-gray-400 text-sm max-w-xs">Start exploring schools and log your visits to track what you liked and didn&apos;t like!</p>
            <Link href="/search" className="mt-6 bg-indigo-600 text-white font-bold text-sm px-6 py-3 rounded-2xl hover:bg-indigo-700 transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Find Schools
            </Link>
          </div>
        ) : (
          visits
            .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
            .map((visit) => (
              <div
                key={visit.schoolId}
                className={`bg-white rounded-3xl border shadow-sm overflow-hidden transition-all duration-200 ${
                  compareMode && selected.has(visit.schoolId) ? 'border-indigo-400 shadow-indigo-100' : 'border-gray-100'
                }`}
              >
                {/* Card header */}
                <div
                  className="flex items-center justify-between p-4 cursor-pointer"
                  onClick={() => compareMode ? toggleSelect(visit.schoolId) : undefined}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {compareMode && (
                      <div className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${selected.has(visit.schoolId) ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300'}`}>
                        {selected.has(visit.schoolId) && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900 text-sm truncate">{visit.schoolName}</h3>
                      <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-400">
                        <MapPin className="w-3 h-3" />
                        {visit.schoolState}
                        {visit.visitDate && <span className="ml-1">· {new Date(visit.visitDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <StarRating rating={visit.overallRating} />
                      <div className="text-[11px] text-gray-400 mt-0.5">{RATING_LABELS[visit.overallRating]}</div>
                    </div>
                    {!compareMode && (
                      <Link href={`/school/${visit.schoolId}#visit`} className="text-gray-300 hover:text-indigo-500 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Notes preview */}
                {!compareMode && (
                  <div className="px-4 pb-3 space-y-2">
                    {visit.notes && (
                      <p className="text-xs text-gray-500 line-clamp-2 italic">&ldquo;{visit.notes}&rdquo;</p>
                    )}
                    <div className="flex gap-3">
                      {visit.pros.length > 0 && (
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide mb-1">Loved</div>
                          {visit.pros.slice(0, 2).map((p, i) => (
                            <div key={i} className="text-xs text-emerald-700 truncate">+ {p}</div>
                          ))}
                          {visit.pros.length > 2 && <div className="text-[10px] text-gray-400">+{visit.pros.length - 2} more</div>}
                        </div>
                      )}
                      {visit.cons.length > 0 && (
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] font-bold text-rose-500 uppercase tracking-wide mb-1">Didn&apos;t Love</div>
                          {visit.cons.slice(0, 2).map((c, i) => (
                            <div key={i} className="text-xs text-rose-600 truncate">− {c}</div>
                          ))}
                          {visit.cons.length > 2 && <div className="text-[10px] text-gray-400">+{visit.cons.length - 2} more</div>}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-1">
                      <Link href={`/school/${visit.schoolId}`} className="flex-1 text-center bg-indigo-50 text-indigo-600 text-xs font-bold py-2 rounded-xl hover:bg-indigo-100 transition-colors">
                        Edit Log
                      </Link>
                      <button onClick={() => handleDelete(visit.schoolId)} className="bg-gray-50 text-gray-400 text-xs font-bold py-2 px-3 rounded-xl hover:bg-red-50 hover:text-red-500 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
        )}
      </div>
    </main>
  );
}
