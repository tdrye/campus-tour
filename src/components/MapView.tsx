'use client';

import { useEffect, useRef } from 'react';
import type { SchoolData } from '@/data/schools';

interface Props {
  schools: SchoolData[];
  userLat?: number;
  userLng?: number;
  centerLat?: number;
  centerLng?: number;
  zoom?: number;
  onSchoolClick?: (school: SchoolData) => void;
}

export default function MapView({ schools, userLat, userLng, centerLat, centerLng, zoom = 7, onSchoolClick }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const initLeaflet = async () => {
      const L = (await import('leaflet')).default;

      const lat = centerLat ?? userLat ?? 37.5;
      const lng = centerLng ?? userLng ?? -79.0;

      const map = L.map(mapRef.current!, {
        center: [lat, lng],
        zoom,
        zoomControl: true,
      });
      mapInstance.current = map;

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19,
      }).addTo(map);

      // User location marker
      if (userLat != null && userLng != null) {
        const userIcon = L.divIcon({
          className: '',
          html: `<div style="width:18px;height:18px;border-radius:50%;background:#4F46E5;border:3px solid white;box-shadow:0 2px 8px rgba(79,70,229,0.5)"></div>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });
        L.marker([userLat, userLng], { icon: userIcon, zIndexOffset: 1000 })
          .addTo(map)
          .bindPopup('<strong>Your Location</strong>');
      }

      // School markers
      schools.forEach((school) => {
        const initials = school.shortName
          .split(' ')
          .filter((w: string) => /^[A-Z]/.test(w))
          .slice(0, 2)
          .map((w: string) => w[0])
          .join('') || school.shortName.slice(0, 2).toUpperCase();

        const color = school.primaryColor;
        const icon = L.divIcon({
          className: '',
          html: `
            <div style="
              width:42px;height:42px;border-radius:50% 50% 50% 0;
              background:${color};border:2.5px solid white;
              box-shadow:0 3px 10px rgba(0,0,0,0.25);
              display:flex;align-items:center;justify-content:center;
              transform:rotate(-45deg);cursor:pointer;
            ">
              <span style="
                transform:rotate(45deg);
                color:white;font-weight:800;font-size:11px;
                font-family:Arial,sans-serif;letter-spacing:-0.5px;
              ">${initials}</span>
            </div>`,
          iconSize: [42, 42],
          iconAnchor: [21, 42],
          popupAnchor: [0, -44],
        });

        const marker = L.marker([school.lat, school.lng], { icon }).addTo(map);

        marker.bindPopup(`
          <div style="font-family:system-ui,Arial;min-width:180px;padding:4px 0">
            <div style="font-weight:700;font-size:13px;color:#1e1b4b;margin-bottom:2px">${school.shortName}</div>
            <div style="font-size:11px;color:#6b7280">${school.city}, ${school.state}</div>
            <div style="font-size:11px;color:#6b7280;margin-top:2px">${school.enrollment.toLocaleString()} students · ${school.ownership}</div>
            ${school.ncaaDivision !== 'None' ? `<div style="font-size:11px;color:#d97706;margin-top:2px;font-weight:600">${school.ncaaSubdivision ?? school.ncaaDivision} · ${school.ncaaConference.split('(')[0].trim()}</div>` : ''}
            <a href="/school/${school.id}" style="display:block;margin-top:8px;background:#4f46e5;color:white;text-align:center;padding:5px 10px;border-radius:6px;text-decoration:none;font-size:12px;font-weight:600">View School →</a>
          </div>`);

        marker.on('click', () => {
          if (onSchoolClick) onSchoolClick(school);
        });
      });
    };

    initLeaflet();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update markers when schools change
  useEffect(() => {
    if (!mapInstance.current) return;
    // Re-center if center changes
    if (centerLat && centerLng) {
      mapInstance.current.setView([centerLat, centerLng], zoom);
    }
  }, [centerLat, centerLng, zoom]);

  return (
    <div ref={mapRef} className="w-full h-full" style={{ zIndex: 0 }} />
  );
}
