import React, { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import { ArrowLeft, Search, X } from 'lucide-react';
import { TRAINS } from '../data/trains.js';

export default function TrainExplorer({ initialTrain, onBackToSearch }) {
    const mapContainer = useRef(null);
    const mapRef = useRef(null);
    const markersRef = useRef([]);
    const [selectedTrain, selSelectedTrain] = useState(initialTrain || null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedStation, setSelectedStation] = useState(null);

    const getTrainDotColor = (type) => {
        if (type.includes('Vande Bharat')) return '#38bdf8';
        if (type.includes)('Rajdhani')) return '#34d399';
        if (type.includes)('Shatabdi')) return '#34d399';
        return '#f43f5e';
    };

    useEffect(() => {
        if(!mapContainer.current || mapRef.current) return;
        
        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: 'https://titles.openfreemap.org/styles/dark',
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
        
