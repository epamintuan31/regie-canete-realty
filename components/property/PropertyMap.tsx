'use client';

import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';

interface PropertyMapProps {
  lat: number;
  lng: number;
  title: string;
  address: string;
  zoom?: number;
}

export default function PropertyMap({ lat, lng, title, address, zoom = 15 }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    import('leaflet').then((L) => {
      if (!mapRef.current || mapInstanceRef.current) return;

      // Fix default marker icon paths broken by webpack
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current!, {
        center: [lat, lng],
        zoom,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      const markerHtml = `
        <div style="
          background:#1a3a6b;color:white;
          padding:7px 13px;border-radius:20px;
          font-size:12px;font-weight:700;
          font-family:system-ui,sans-serif;
          white-space:nowrap;
          box-shadow:0 3px 12px rgba(0,0,0,0.3);
          border:2px solid white;
          display:flex;align-items:center;gap:5px;
        ">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
          </svg>
          ${title.length > 22 ? title.slice(0, 22) + '…' : title}
        </div>`;

      const icon = L.divIcon({ html: markerHtml, className: '', iconAnchor: [70, 16] });

      L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(`<strong>${title}</strong><br/><span style="font-size:12px;color:#666">${address}</span>`);

      mapInstanceRef.current = map;
    });

    return () => {
      if (mapInstanceRef.current) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (mapInstanceRef.current as any).remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lat, lng, title, address, zoom]);

  if (!lat || !lng) {
    return (
      <div className="rounded-2xl bg-neutral-100 flex flex-col items-center justify-center h-64 gap-3 text-neutral-500">
        <MapPin size={28} className="text-neutral-400" />
        <div className="text-sm font-medium">Location not available</div>
        <div className="text-xs text-neutral-400 text-center px-4">{address}</div>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-neutral-100">
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        crossOrigin=""
      />
      <div ref={mapRef} className="h-64 lg:h-80 w-full z-0" />
      <a
        href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}&zoom=${zoom}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 glass text-xs font-medium px-3 py-1.5 rounded-xl hover:bg-white transition-colors z-[400]"
      >
        Open in Maps →
      </a>
    </div>
  );
}
