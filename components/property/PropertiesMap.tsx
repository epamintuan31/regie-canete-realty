'use client';

import { useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import type { Property } from '@/types';
import { formatPrice } from '@/lib/utils';

interface PropertiesMapProps {
  properties: Property[];
  onSelectProperty?: (property: Property) => void;
}

export default function PropertiesMap({ properties, onSelectProperty }: PropertiesMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const validProps = properties.filter((p) => p.location?.lat && p.location?.lng);
    if (validProps.length === 0) return;

    import('leaflet').then((L) => {
      if (!mapRef.current || mapInstanceRef.current) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(mapRef.current!, {
        zoomControl: true,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      const bounds = L.latLngBounds([]);

      validProps.forEach((p) => {
        bounds.extend([p.location.lat, p.location.lng]);

        const markerHtml = `
          <div style="
            background:#1a3a6b;color:white;
            padding:5px 10px;border-radius:20px;
            font-size:12px;font-weight:700;
            font-family:system-ui,sans-serif;
            box-shadow:0 2px 8px rgba(0,0,0,0.3);
            border:2px solid white;
            cursor:pointer;white-space:nowrap;
          ">${formatPrice(p.price)}</div>`;

        const icon = L.divIcon({ html: markerHtml, className: '', iconAnchor: [28, 16] });

        const marker = L.marker([p.location.lat, p.location.lng], { icon }).addTo(map);

        marker.bindPopup(`
          <div style="font-family:system-ui,sans-serif;min-width:180px">
            <strong style="font-size:13px;color:#1a3a6b">${p.title}</strong>
            <div style="font-size:12px;color:#666;margin-top:3px">${p.location.city}</div>
            <div style="font-size:14px;font-weight:700;color:#1a3a6b;margin-top:4px">${formatPrice(p.price)}</div>
            <a href="/property/${p.slug}" style="display:inline-block;margin-top:8px;font-size:12px;color:#1a3a6b;font-weight:600;">
              View Details →
            </a>
          </div>
        `);

        marker.on('click', () => onSelectProperty?.(p));
      });

      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
      }

      mapInstanceRef.current = map;
    });

    return () => {
      if (mapInstanceRef.current) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (mapInstanceRef.current as any).remove();
        mapInstanceRef.current = null;
      }
    };
  }, [properties]);

  if (properties.length === 0) {
    return (
      <div className="rounded-2xl bg-neutral-100 flex flex-col items-center justify-center h-80 gap-3 text-neutral-500">
        <MapPin size={32} className="text-neutral-400" />
        <div className="text-sm font-medium">No properties to display on map</div>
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
      <div ref={mapRef} className="h-80 w-full z-0" />
      <div className="absolute top-3 left-3 glass text-xs font-medium px-3 py-1.5 rounded-xl z-[400]">
        {properties.filter(p => p.location?.lat).length} properties
      </div>
    </div>
  );
}
