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

          <div className="relative flex items-center bg-[#181a20] border border-zinc-700 rounded-xl px-3 py-2 text-zinc-200 focus-within:border-zinc-400 transition-colors">
            <Search className="w-4 h-4 text-zinc-500 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Train, station or destination"
              className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-zinc-500 hover:text-white">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center bg-[#121318]/95 backdrop-blur-md border border-zinc-700/80 rounded-full px-5 py-1.5 shadow-2xl">
        <button
          onClick={resetAllIndia}
          className="text-xs font-sans text-white font-semibold tracking-wide hover:text-zinc-300 transition-colors"
        >
          Live Map
        </button>
      </div>

      {selectedTrain && (
        <div className="absolute bottom-5 right-4 z-40 w-full max-w-sm sm:max-w-md animate-fadeIn">
          <div className="bg-[#121318]/95 backdrop-blur-md border border-zinc-700 rounded-2xl p-4 shadow-2xl text-left text-zinc-200">
            <div className="flex items-start justify-between pb-3 border-b border-zinc-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono font-semibold text-xs bg-zinc-800 text-zinc-300 border border-zinc-700/80 px-2 py-0.5 rounded">
                    #{selectedTrain.number}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800">
                    {selectedTrain.type}
                  </span>
                </div>
                <h3 className="font-serif text-base text-white font-medium">
                  {selectedTrain.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedTrain(null)}
                className="text-zinc-500 hover:text-white p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-2.5 text-xs font-mono space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Route:</span>
                <span className="text-zinc-200 font-medium">{selectedTrain.from} ({selectedTrain.fromCode}) ➔ {selectedTrain.to} ({selectedTrain.toCode})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Duration / Distance:</span>
                <span className="text-zinc-300">{selectedTrain.duration} • {selectedTrain.distance}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Runs On:</span>
                <span className="text-amber-400 font-medium">{selectedTrain.runsOn}</span>
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-zinc-800">
              <div className="text-[10px] font-mono uppercase text-zinc-500 mb-1.5 font-bold">
                Platforms ({selectedTrain.stops.length} Stops)
              </div>
              <div className="max-h-36 overflow-y-auto divide-y divide-zinc-800/40 pr-1">
                {selectedTrain.stops.map((stop) => (
                  <div
                    key={stop.code}
                    onClick={() => {
                      setSelectedStation(stop);
                      if (mapRef.current) {
                        mapRef.current.easeTo({ center: [stop.lng, stop.lat], zoom: 7.5, duration: 600 });
                      }
                    }}
                    className={`py-1.5 px-2 flex items-center justify-between text-[11px] font-mono rounded cursor-pointer transition-colors ${
                      selectedStation?.code === stop.code ? 'bg-zinc-800 text-white' : 'hover:bg-zinc-800/50 text-zinc-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-200 font-semibold">{stop.code}</span>
                      <span className="text-zinc-400 truncate max-w-[130px]">{stop.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-400">{stop.arr}</span>
                      <span className="text-zinc-600">/</span>
                      <span className="text-zinc-100 font-medium">{stop.dep}</span>
                      <span className="bg-[#181a20] border border-zinc-700/60 text-zinc-400 px-1 rounded text-[9px]">P{stop.plat}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}