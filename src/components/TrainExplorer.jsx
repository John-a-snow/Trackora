import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { ArrowLeft, Search, X } from 'lucide-react';
import { TRAINS } from '../data/trains.js';

export default function TrainExplorer({ initialTrain, onBackToSearch }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const [selectedTrain, setSelectedTrain] = useState(initialTrain || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStation, setSelectedStation] = useState(null);

  const getTrainDotColor = (type) => {
    if (type.includes('Vande Bharat')) return '#38bdf8';
    if (type.includes('Rajdhani')) return '#fbbf24';
    if (type.includes('Shatabdi')) return '#34d399';
    return '#f43f5e';
  };

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://tiles.openfreemap.org/styles/dark',
      center: [79.2, 22.0],
      zoom: 4.8,
      minZoom: 3.8,
      maxZoom: 14,
      pitchWithRotate: false
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');

    map.on('load', () => {
      mapRef.current = map;
      renderAllRoutes(map);
    });

    const handleResize = () => map.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    renderAllRoutes(mapRef.current);
  }, [selectedTrain, searchQuery]);

  const renderAllRoutes = (map) => {
    const q = searchQuery.toLowerCase().trim();
    const visibleTrains = q
      ? TRAINS.filter(t =>
          t.number.includes(q) ||
          t.name.toLowerCase().includes(q) ||
          t.from.toLowerCase().includes(q) ||
          t.to.toLowerCase().includes(q) ||
          t.fromCode.toLowerCase().includes(q) ||
          t.toCode.toLowerCase().includes(q) ||
          t.stops.some(s => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q))
        )
      : TRAINS;

    const allFeatures = visibleTrains.map(t => ({
      type: 'Feature',
      properties: { number: t.number, isSelected: selectedTrain?.number === t.number },
      geometry: {
        type: 'LineString',
        coordinates: t.stops.map(s => [s.lng, s.lat])
      }
    }));

    if (map.getLayer('all-rail-network')) map.removeLayer('all-rail-network');
    if (map.getLayer('selected-rail-line')) map.removeLayer('selected-rail-line');
    if (map.getSource('rail-network-source')) map.removeSource('rail-network-source');

    map.addSource('rail-network-source', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: allFeatures }
    });

    map.addLayer({
      id: 'all-rail-network',
      type: 'line',
      source: 'rail-network-source',
      layout: { 'line-join': 'round', 'line-cap': 'round' },
      paint: {
        'line-color': '#3f3f46',
        'line-width': 1.8,
        'line-opacity': 0.7
      }
    });

    if (selectedTrain) {
      const selectedCoords = selectedTrain.stops.map(s => [s.lng, s.lat]);
      const selGeojson = {
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: selectedCoords }
      };

      if (map.getSource('selected-route-source')) map.removeSource('selected-route-source');
      map.addSource('selected-route-source', { type: 'geojson', data: selGeojson });

      map.addLayer({
        id: 'selected-rail-line',
        type: 'line',
        source: 'selected-route-source',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': '#fbbf24',
          'line-width': 3.5,
          'line-opacity': 0.95
        }
      });
    }

    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    visibleTrains.forEach(train => {
      const isSelected = selectedTrain?.number === train.number;
      const color = getTrainDotColor(train.type);
      const activeStopIndex = Math.min(Math.floor(train.stops.length / 2), train.stops.length - 1);
      const currentStop = train.stops[activeStopIndex];

      const el = document.createElement('div');
      el.className = 'cursor-pointer flex flex-col items-center';
      el.innerHTML = `
        ${isSelected ? `
          <div style="font-family:monospace; font-size:9px; font-weight:700; background:#121318; color:#fbbf24; padding:1px 5px; border-radius:4px; border:1px solid #fbbf24; white-space:nowrap; margin-bottom:3px;">
            ${train.number}
          </div>
        ` : ''}
        <div style="width:${isSelected ? '11px' : '8px'}; height:${isSelected ? '11px' : '8px'}; border-radius:50%; background:${color}; border:${isSelected ? '2px solid #ffffff' : '1.5px solid #08090c'}; transition:transform 0.15s ease;" class="hover:scale-150"></div>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedTrain(train);
        setSelectedStation(null);
        map.easeTo({
          center: [currentStop.lng, currentStop.lat],
          zoom: Math.max(map.getZoom(), 6),
          duration: 600
        });
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([currentStop.lng, currentStop.lat])
        .addTo(map);

      markersRef.current.push(marker);

      if (isSelected) {
        train.stops.forEach((stop, i) => {
          const isSource = i === 0;
          const isDest = i === train.stops.length - 1;
          const stopColor = isSource ? '#fbbf24' : isDest ? '#fbbf24' : '#a1a1aa';

          const stopEl = document.createElement('div');
          stopEl.className = 'cursor-pointer hover:scale-125 transition-transform z-10';
          stopEl.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center;">
              <span style="font-family:monospace; font-size:8px; color:#d4d4d8; background:#18181b; padding:1px 3px; border-radius:2px; margin-bottom:2px;">${stop.code}</span>
              <div style="width:6px; height:6px; border-radius:50%; background:${stopColor}; border:1px solid #000;"></div>
            </div>
          `;

          stopEl.addEventListener('click', (ev) => {
            ev.stopPropagation();
            setSelectedStation(stop);
            map.easeTo({ center: [stop.lng, stop.lat], zoom: 7.5, duration: 600 });
          });

          const stopMarker = new maplibregl.Marker({ element: stopEl })
            .setLngLat([stop.lng, stop.lat])
            .addTo(map);

          markersRef.current.push(stopMarker);
        });
      }
    });
  };

  const resetAllIndia = () => {
    setSelectedTrain(null);
    setSelectedStation(null);
    if (mapRef.current) {
      mapRef.current.easeTo({ center: [79.2, 22.0], zoom: 4.8, duration: 800 });
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full bg-[#08090c] text-zinc-100 overflow-hidden select-none">
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />

      <div className="absolute top-4 left-4 z-30 w-full max-w-xs sm:max-w-sm">
        <div className="bg-[#121318]/95 backdrop-blur-md border border-zinc-700/80 rounded-2xl shadow-2xl p-3 text-left">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
              Search the map
            </span>
            <button
              onClick={onBackToSearch}
              className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>