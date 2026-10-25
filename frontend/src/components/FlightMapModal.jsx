import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './FlightMapModal.css';

const FlightMapModal = ({ flight, onClose }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [flightProgress, setFlightProgress] = useState(48); // Live progress percentage

  useEffect(() => {
    if (!flight || !mapContainerRef.current) return;

    // Default coordinates fallback if missing
    const originLat = flight.originCoordinates?.lat ?? 40.6413;
    const originLng = flight.originCoordinates?.lng ?? -73.7781;
    const destLat = flight.destinationCoordinates?.lat ?? 33.9416;
    const destLng = flight.destinationCoordinates?.lng ?? -118.4085;

    // Initialize Map with Carto Voyager basemap
    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: false
    });
    mapInstanceRef.current = map;

    // Add CartoDB Voyager Tile Layer
    const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY;
    const tileUrl = cartoApiKey
      ? `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoApiKey}`
      : `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png`;
    L.tileLayer(tileUrl, {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Custom Airport Icons
    const originIcon = L.divIcon({
      className: 'custom-airport-pin origin-pin',
      html: `<div className="pin-pulse"></div><div className="pin-label">🛫 ${flight.origin}</div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });

    const destIcon = L.divIcon({
      className: 'custom-airport-pin dest-pin',
      html: `<div className="pin-pulse"></div><div className="pin-label">🛬 ${flight.destination}</div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });

    // Add Markers
    const originMarker = L.marker([originLat, originLng], { icon: originIcon }).addTo(map);
    originMarker.bindPopup(`<b>${flight.originCity}</b><br/>${flight.originAirport}`);

    const destMarker = L.marker([destLat, destLng], { icon: destIcon }).addTo(map);
    destMarker.bindPopup(`<b>${flight.destinationCity}</b><br/>${flight.destinationAirport}`);

    // Generate Curved Flight Path (Arc Interpolation)
    const pointsCount = 100;
    const curvePoints = [];
    
    // Midpoint curve offset for flight arc
    const midLat = (originLat + destLat) / 2;
    const midLng = (originLng + destLng) / 2;
    // Calculate perpendicular arc curvature
    const dx = destLng - originLng;
    const dy = destLat - originLat;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const arcHeight = Math.min(distance * 0.25, 20); // curvature factor

    for (let i = 0; i <= pointsCount; i++) {
      const t = i / pointsCount;
      // Quadratic bezier curve interpolation
      const lat = (1 - t) * (1 - t) * originLat + 2 * (1 - t) * t * (midLat + arcHeight) + t * t * destLat;
      const lng = (1 - t) * (1 - t) * originLng + 2 * (1 - t) * t * midLng + t * t * destLng;
      curvePoints.push([lat, lng]);
    }

    // Draw Flight Route Polyline
    const flightPath = L.polyline(curvePoints, {
      color: '#0284c7',
      weight: 3.5,
      dashArray: '8, 8',
      opacity: 0.85
    }).addTo(map);

    // Fit map bounds to encompass full route
    map.fitBounds(flightPath.getBounds(), { padding: [60, 60] });

    // Animated Plane Marker
    const planeIcon = L.divIcon({
      className: 'moving-plane-marker',
      html: `<div className="plane-shadow">✈️</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    const planeMarker = L.marker(curvePoints[0], { icon: planeIcon }).addTo(map);

    // Animate Plane Motion along Curve
    let stepIndex = 0;
    const animatePlane = () => {
      stepIndex = (stepIndex + 0.25) % pointsCount;
      const indexFloor = Math.floor(stepIndex);
      const nextIndex = Math.min(indexFloor + 1, pointsCount);
      const subT = stepIndex - indexFloor;

      const p1 = curvePoints[indexFloor];
      const p2 = curvePoints[nextIndex];

      const currentLat = p1[0] + (p2[0] - p1[0]) * subT;
      const currentLng = p1[1] + (p2[1] - p1[1]) * subT;

      planeMarker.setLatLng([currentLat, currentLng]);
      setFlightProgress(Math.round((stepIndex / pointsCount) * 100));

      animationFrameRef.current = requestAnimationFrame(animatePlane);
    };

    animatePlane();

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [flight]);

  if (!flight) return null;

  return (
    <div className="map-modal-overlay" onClick={onClose}>
      <div className="map-modal-content animate-pop-in" onClick={(e) => e.stopPropagation()}>
        <div className="map-header">
          <div className="map-title-group">
            <span className="airline-badge">✈️ {flight.airline}</span>
            <span className="flight-num">{flight.flightNumber}</span>
            <span className="live-pill">🔴 LIVE RADAR</span>
          </div>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="map-container-wrapper">
          <div ref={mapContainerRef} className="leaflet-map-canvas"></div>
          
          <div className="map-hud-overlay">
            <div className="hud-card">
              <div className="hud-route">
                <strong>{flight.originCity || flight.origin} ({flight.origin})</strong>
                <span className="hud-arrow">➔</span>
                <strong>{flight.destinationCity || flight.destination} ({flight.destination})</strong>
              </div>
              <div className="hud-stats">
                <div className="hud-stat">
                  <span className="stat-label">Altitude</span>
                  <span className="stat-val">36,000 ft</span>
                </div>
                <div className="hud-stat">
                  <span className="stat-label">Ground Speed</span>
                  <span className="stat-val">540 mph</span>
                </div>
                <div className="hud-stat">
                  <span className="stat-label">Duration</span>
                  <span className="stat-val">{flight.flightDuration || 'Direct'}</span>
                </div>
                <div className="hud-stat">
                  <span className="stat-label">Route Progress</span>
                  <span className="stat-val">{flightProgress}%</span>
                </div>
              </div>
              <div className="progress-bar-bg">
                <div className="progress-bar-fill" style={{ width: `${flightProgress}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightMapModal;
