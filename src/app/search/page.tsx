'use client';

import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import SchoolCard from '@/components/SchoolCard';
import { SCHOOLS, searchSchools, getNearbySchools, getDistanceMiles, STATES, type SchoolData } from '@/data/schools';

const OWNERSHIP_OPTIONS = [
  { value: '', label: 'Any' },
  { value: 'public', label: 'Public' },
  { value: 'private', label: 'Private' },
];

const DIVISION_OPTIONS = [
  { value: '', label: 'Any' },
  { value: 'FBS', label: 'FBS (Power)' },
  { value: 'FCS', label: 'FCS' },
  { value: 'Division I', label: 'D-I (no football)' },
  { value: 'Division III', label: 'Division III' },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [ownership, setOwnership] = useState('');
  const [division, setDivision] = useState('');
  const [radiusMiles, setRadiusMiles] = useState(100);
  const [userLat, setUserLat] = useState<number | undefined>();
  const [userLng, setUserLng] = useState<number | undefined>();
  const [showFilters, setShowFilters] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  const getLocation = () => {
    setGpsLoading(true);
    navigator.geolocation?.getCurrentPosition(
      (p) => { setUserLat(p.coords.latitude); setUserLng(p.coords.longitude); setGpsLoading(false); },
      () => setGpsLoading(false),
      { timeout: 8000 }
    );
  };

  const filter = (schools: SchoolData[]) => {
    let list = schools;
    if (selectedState) list = list.filter((s) => s.state === selectedState);
    if (ownership) list = list.filter((s) => s.ownership === ownership);
    if (division) {
      list = list.filter((s) => {
        if (division === 'FBS') return s.ncaaSubdivision === 'FBS';
        if (division === 'FCS') return s.ncaaSubdivision === 'FCS';
        if (division === 'Division I') return s.ncaaDivision === 'Division I' && !s.ncaaSubdivision;
        if (division === 'Division III') return s.ncaaDivision === 'Division III';
        return true;
      });
    }
    return list;
  };

  let results: SchoolData[];
  if (query) {
    results = filter(searchSchools(query));
  } else if (userLat && userLng) {
    results = filter(getNearbySchools(userLat, userLng, radiusMiles));
  } else {
    results = filter(SCHOOLS);
  }

  const activeFilterCount = [selectedState, ownership, division].filter(Boolean).length;

  return (
    <main className="flex flex-col h-full pb-16">
      {/* Header */}
      <div className="shrink-0 px-4 pt-5 pb-3 bg-white border-b border-gray-100 space-y-3">
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
          <span className="text-indigo-600">Find</span> Schools
        </h1>

        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="School name, city, program, sport..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-10 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>

        {/* Filter row */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              showFilters || activeFilterCount > 0
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>

          <button
            onClick={getLocation}
            disabled={gpsLoading}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
              userLat ? 'bg-indigo-100 text-indigo-700 border-indigo-200' : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300'
            }`}
          >
            📍 {userLat ? 'Near Me' : gpsLoading ? 'Finding...' : 'Use My Location'}
          </button>

          {userLat && (
            <select
              value={radiusMiles}
              onChange={(e) => setRadiusMiles(Number(e.target.value))}
              className="px-2 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 bg-white text-gray-600 focus:outline-none"
            >
              {[25, 50, 100, 200, 300].map((r) => (
                <option key={r} value={r}>{r} mi</option>
              ))}
            </select>
          )}
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-gray-50 rounded-2xl p-3 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">State</label>
              <div className="flex flex-wrap gap-1.5">
                <button onClick={() => setSelectedState('')} className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${!selectedState ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>All</button>
                {STATES.map((s) => (
                  <button key={s} onClick={() => setSelectedState(s === selectedState ? '' : s)} className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${selectedState === s ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">School Type</label>
                <div className="flex gap-1.5">
                  {OWNERSHIP_OPTIONS.map((o) => (
                    <button key={o.value} onClick={() => setOwnership(o.value)} className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${ownership === o.value ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>{o.label}</button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Athletics</label>
              <div className="flex flex-wrap gap-1.5">
                {DIVISION_OPTIONS.map((d) => (
                  <button key={d.value} onClick={() => setDivision(d.value)} className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${division === d.value ? 'bg-amber-500 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>{d.label}</button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3">
        <p className="text-xs text-gray-400 font-medium mb-3">
          {results.length} {results.length === 1 ? 'school' : 'schools'} found
        </p>
        <div className="space-y-2.5">
          {results.map((school) => (
            <SchoolCard
              key={school.id}
              school={school}
              distance={userLat ? getDistanceMiles(userLat, userLng!, school.lat, school.lng) : undefined}
            />
          ))}
          {results.length === 0 && (
            <div className="text-center py-16">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-gray-500 font-medium">No schools match your filters</p>
              <p className="text-gray-400 text-sm mt-1">Try broadening your search</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
