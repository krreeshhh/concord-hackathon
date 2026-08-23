'use client';

import React, { useEffect, useState, useRef } from 'react';
import { CitizenRequest } from '@/types';
import { useNation } from '@/contexts/NationContext';
import { MapPin } from 'lucide-react';

interface HotspotMapProps {
  requests: CitizenRequest[];
}

export function HotspotMap({ requests }: HotspotMapProps) {
  const { activeNation } = useNation();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapInstanceRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let L: any;
    async function initMap() {
      L = (await import('leaflet')).default;

      const linkId = 'leaflet-css';
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      if (!mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const initialCenter: [number, number] = activeNation.country_code === 'ZAF' ? [-28.4793, 24.6727] : [20.5937, 78.9629];
        const initialZoom = activeNation.country_code === 'ZAF' ? 5 : 5;

        const map = L.map(mapContainerRef.current, {
          center: initialCenter,
          zoom: initialZoom,
          zoomControl: false,
          attributionControl: false
        });

        // Clean light Carto Voyager tiles
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          maxZoom: 19,
          subdomains: 'abcd'
        }).addTo(map);

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        const markersLayer = L.layerGroup().addTo(map);
        markersLayerRef.current = markersLayer;
        mapInstanceRef.current = map;
        setMapLoaded(true);

        setTimeout(() => {
          map.invalidateSize();
        }, 200);
      }
    }

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [activeNation.country_code]);

  // Update markers
  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current || !markersLayerRef.current) return;

    async function updateMarkers() {
      const L = (await import('leaflet')).default;
      const markersLayer = markersLayerRef.current;
      const map = mapInstanceRef.current;

      markersLayer.clearLayers();
      map.invalidateSize();

      if (activeNation.country_code === 'ZAF') {
        map.setView([-28.4793, 24.6727], 5);
      } else if (activeNation.country_code === 'IND') {
        map.setView([20.5937, 78.9629], 5);
      } else {
        map.setView([15.0, 10.0], 2);
      }

      const filtered = requests.filter(r => r.latitude && r.longitude);
      const sortedByPriority = [...filtered].sort((a, b) => b.priority_score - a.priority_score);
      const top3Ids = new Set(sortedByPriority.slice(0, 3).map(r => r.id));

      filtered.forEach(req => {
        const isTop3 = top3Ids.has(req.id);
        const isEligible = req.eligibility === 'eligible';
        const isIneligible = req.eligibility === 'ineligible';
        const color = isEligible ? '#16a34a' : isIneligible ? '#dc2626' : '#d97706';

        const customIcon = L.divIcon({
          className: 'custom-leaflet-marker',
          html: `
            <div class="relative flex items-center justify-center">
              ${isTop3 ? `<div class="absolute w-8 h-8 rounded-full animate-ping opacity-75" style="background-color: ${color}40;"></div>` : ''}
              <div class="w-7 h-7 rounded-full shadow-md flex items-center justify-center text-white text-[11px] font-bold border-2 border-white transition-transform hover:scale-110" style="background-color: ${color};">
                ${Math.round(req.priority_score)}
              </div>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14]
        });

        const marker = L.marker([req.latitude!, req.longitude!], { icon: customIcon });

        const popupContent = document.createElement('div');
        popupContent.className = 'p-1 font-sans text-xs space-y-2 max-w-xs bg-white text-slate-900';
        popupContent.innerHTML = `
          <div class="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
            <span class="font-mono font-bold text-slate-800">${req.id}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded font-semibold ${isEligible ? 'bg-green-100 text-green-800' : isIneligible ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}">
              ${req.eligibility.toUpperCase()}
            </span>
          </div>
          <p class="font-bold text-slate-900 leading-tight">${req.extracted.request_type || req.extracted.summary}</p>
          <p class="text-slate-500 text-[11px]">📍 ${req.district}</p>
          <div class="flex items-center justify-between text-[11px] bg-slate-50 p-1.5 rounded-lg border border-slate-100">
            <span class="text-slate-600">Est. Cost: <strong class="text-slate-800">${req.extracted.country_code === 'ZAF' ? 'R' : '₹'} ${req.extracted.estimated_cost.toLocaleString()}</strong></span>
            <span class="text-slate-600">Priority: <strong class="text-primary">${req.priority_score}</strong></span>
          </div>
          <a href="/request/${req.id}" class="block text-center py-1.5 rounded-xl bg-primary text-white font-semibold text-[11px] hover:bg-primary/90 transition-all shadow-xs">
            Open Audit Trace & Decision →
          </a>
        `;

        marker.bindPopup(popupContent);
        marker.addTo(markersLayer);
      });
    }

    updateMarkers();
  }, [requests, mapLoaded, activeNation.country_code]);

  return (
    <div className="relative w-full h-full min-h-[520px] rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xs bg-white flex flex-col">
      <div ref={mapContainerRef} className="w-full h-full flex-1 min-h-[520px] z-10" />

      {/* Floating Apple Translucent Map Legend (§12) */}
      <div className="absolute bottom-4 left-4 z-20 apple-glass px-4 py-3 rounded-2xl border border-slate-200 shadow-md text-[11px] space-y-1.5 text-slate-900">
        <div className="font-bold flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span>Statutory Eligibility Hotspots</span>
        </div>
        <div className="flex items-center gap-3 font-medium">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> Eligible</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Needs Review</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span> Ineligible</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span> Top 3 Pulse</span>
        </div>
      </div>
    </div>
  );
}
