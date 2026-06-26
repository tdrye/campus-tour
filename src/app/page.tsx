'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Navigation, ChevronDown } from 'lucide-react';
import SchoolCard from '@/components/SchoolCard';
import { SCHOOLS, getNearbySchools, getDistanceMiles, type SchoolData } from '@/data/schools';

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false, loading: () => <div className="w-full h-full bg-indigo-50 animate-pulse" /> });

export default function HomePage() {
  const [userLat, setUserLat] = useState<number | undefined>();
  const [userLng, setUserLng] = useState<number | undefined>();
  const [locationError, setLocationError] = useState(false);
  const [nearbySchools, setNearbySchools] = useState<SchoolData[]>([]);
  const [showList, setShowList] = useState(false);
  const radius = 150;

  // Default center: midpoint of the corridor (NC/VA)
  const centerLat = userLat ?? 37.5;
  const centerLng = userLng ?? -79.0;

  useEffect(() => {
    if (!navigator.geolocation) { setLocationError(true); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLat(pos.coords.latitude);
        setUserLng(pos.coords.longitude);
        setNearbySchools(getNearbySchools(pos.coords.latitude, pos.coords.longitude, radius));
      },
      () => setLocationError(true),
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }, []);

  const displaySchools = nearbySchools.length > 0 ? nearbySchools : SCHOOLS;

  return (
    <main className="flex flex-col h-full pb-16">
      {/* Header */}
      <div className="shrink-0 px-4 pt-5 pb-3 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              <span className="text-indigo-600">Campus</span> Tour
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              {userLat ? `${nearbySchools.length} schools within ${radius} miles` : `${SCHOOLS.length} schools · Atlanta → New York`}
            </p>
          </div>
          <button
            onClick={() =>
              navigator.geolocation?.getCurrentPosition(
                (p) => {
                  setUserLat(p.coords.latitude);
                  setUserLng(p.coords.longitude);
                  setNearbySchools(getNearbySchools(p.coords.latitude, p.coords.longitude, radius));
                },
                () => setLocationError(true)
              )
            }
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
              userLat
                ? 'bg-indigo-100 text-indigo-700'
                : locationError
                ? 'bg-red-50 text-red-500'
                : 'bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            {userLat ? 'Located' : locationError ? 'No GPS' : 'Find Me'}
          </button>
        </div>
      </div>

      {/* Map */}
      <div className={`shrink-0 transition-all duration-300 ${showList ? 'h-36' : 'h-72'}`}>
        <MapView
          schools={displaySchools}
          userLat={userLat}
          userLng={userLng}
          centerLat={centerLat}
          centerLng={centerLng}
          zoom={userLat ? 9 : 7}
        />
      </div>

      {/* Toggle handle */}
      <button
        onClick={() => setShowList((s) => !s)}
        className="shrink-0 flex items-center justify-center gap-1.5 py-2.5 bg-white border-t border-b border-gray-100 text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors"
      >
        <ChevronDown className={`w-4 h-4 transition-transform ${showList ? 'rotate-180' : ''}`} />
        {showList ? 'Show Map' : `Browse ${displaySchools.length} Schools`}
      </button>

      {/* School list */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-3 space-y-2.5">
        {locationError && !userLat && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 mb-1">
            <p className="text-xs text-amber-700 font-medium">
              Location not available — showing all {SCHOOLS.length} corridor schools. Tap Search to filter by area.
            </p>
          </div>
        )}
        {displaySchools.map((school) => (
          <SchoolCard
            key={school.id}
            school={school}
            distance={userLat ? getDistanceMiles(userLat, userLng!, school.lat, school.lng) : undefined}
          />
        ))}
      </div>
    </main>
  );
}
