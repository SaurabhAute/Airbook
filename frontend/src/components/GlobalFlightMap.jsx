import { useEffect, useMemo, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './GlobalFlightMap.css';

const MAX_MAP_FLIGHTS = 200;

function sampleEvenly(list, limit) {
  if (list.length <= limit) return list;
  const step = list.length / limit;
  const sampled = [];
  for (let i = 0; i < limit; i += 1) {
    sampled.push(list[Math.floor(i * step)]);
  }
  return sampled;
}

function selectDisplayFlights(flights) {
  if (!Array.isArray(flights) || flights.length === 0) return [];
  if (flights.length <= MAX_MAP_FLIGHTS) return flights;

  const national = flights.filter((f) => f.flightType === 'National');
  const international = flights.filter((f) => f.flightType === 'International');

  if (national.length > 0 && international.length > 0) {
    const natLimit = Math.min(national.length, Math.round(MAX_MAP_FLIGHTS * 0.3));
    const intlLimit = Math.min(international.length, MAX_MAP_FLIGHTS - natLimit);
    return [
      ...sampleEvenly(national, natLimit),
      ...sampleEvenly(international, intlLimit)
    ];
  }

  return sampleEvenly(flights, MAX_MAP_FLIGHTS);
}

const GlobalFlightMap = ({ flights }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const animationRef = useRef(null);

  const displayFlights = useMemo(() => selectDisplayFlights(flights), [flights]);

  useEffect(() => {
    if (!mapContainerRef.current || displayFlights.length === 0) return;

    // Initialize Leaflet Map with Carto Dark Matter Tiles
    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: false,
      preferCanvas: true,
      worldCopyJump: true
    }).setView([25.0, 10.0], 2);

    mapInstanceRef.current = map;

    // Add CartoDB Dark Matter tile layer
    const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY;
    const tileUrl = cartoApiKey
      ? `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${cartoApiKey}`
      : `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png`;
    L.tileLayer(tileUrl, {
      maxZoom: 18,
      subdomains: 'abcd',
    }).addTo(map);

    const animatedPlanes = [];

    displayFlights.forEach((flight) => {
      const origLat = flight.originCoordinates?.lat ?? 40.6413;
      const origLng = flight.originCoordinates?.lng ?? -73.7781;
      const destLat = flight.destinationCoordinates?.lat ?? 33.9416;
      const destLng = flight.destinationCoordinates?.lng ?? -118.4085;

      // Draw Flight Arc Polyline
      const points = [];
      const midLat = (origLat + destLat) / 2;
      const midLng = (origLng + destLng) / 2;
      const dx = destLng - origLng;
      const dy = destLat - origLat;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const arcH = Math.min(dist * 0.2, 15);

      for (let i = 0; i <= 60; i++) {
        const t = i / 60;
        const lat = (1 - t) * (1 - t) * origLat + 2 * (1 - t) * t * (midLat + arcH) + t * t * destLat;
        const lng = (1 - t) * (1 - t) * origLng + 2 * (1 - t) * t * midLng + t * t * destLng;
        points.push([lat, lng]);
      }

      L.polyline(points, {
        color: '#0284c7',
        weight: 1.5,
        opacity: 0.4,
        dashArray: '4, 4'
      }).addTo(map);

      // Plane marker
      const planeIcon = L.divIcon({
        className: 'radar-plane-icon',
        html: `<div class="radar-plane" title="${flight.airline} (${flight.flightNumber}): ${flight.origin} ➔ ${flight.destination}">✈️</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const startOffset = Math.random() * 60; // random start position along route
      const marker = L.marker(points[Math.floor(startOffset)], { icon: planeIcon }).addTo(map);
      marker.bindPopup(`
        <div style="font-family: sans-serif; color: #0f172a;">
          <h4 style="margin:0; color:#0284c7;">${flight.airline} (${flight.flightNumber})</h4>
          <p style="margin:4px 0 0 0; font-size:12px;"><b>${flight.originCity} ➔ ${flight.destinationCity}</b></p>
          <p style="margin:2px 0 0 0; font-size:11px; color:#64748b;">${flight.aircraftType || 'Boeing 737'} • ${flight.flightDuration || 'Direct'}</p>
        </div>
      `);

      animatedPlanes.push({ marker, points, step: startOffset, speed: 0.15 + Math.random() * 0.1 });
    });

    // Animation Loop
    const animateAll = () => {
      animatedPlanes.forEach((p) => {
        p.step = (p.step + p.speed) % 60;
        const idx = Math.floor(p.step);
        const nextIdx = Math.min(idx + 1, 60);
        const subT = p.step - idx;

        const p1 = p.points[idx];
        const p2 = p.points[nextIdx];

        const cLat = p1[0] + (p2[0] - p1[0]) * subT;
        const cLng = p1[1] + (p2[1] - p1[1]) * subT;

        p.marker.setLatLng([cLat, cLng]);
      });

      animationRef.current = requestAnimationFrame(animateAll);
    };

    animateAll();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [displayFlights]);

  return (
    <div className="global-map-card">
      <div className="global-map-header">
        <div>
          <h3>🌍 Live AirBook Flight Radar</h3>
          <p>Real-time motion tracking of airborne domestic & international flights worldwide</p>
        </div>
        <div className="radar-status-badge">
          <span className="radar-dot"></span> LIVE AIR TRAFFIC ({displayFlights.length} ACTIVE)
        </div>
      </div>
      <div className="global-map-wrapper">
        <div ref={mapContainerRef} className="global-leaflet-canvas"></div>
      </div>
    </div>
  );
};

export default GlobalFlightMap;
