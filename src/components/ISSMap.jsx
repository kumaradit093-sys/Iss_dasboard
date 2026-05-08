import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Custom ISS icon
const issIcon = L.divIcon({
  className: '',
  html: `<div style="
    width:36px;height:36px;
    background:linear-gradient(135deg,#38bdf8,#818cf8);
    border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    box-shadow:0 0 20px rgba(56,189,248,0.7),0 0 40px rgba(56,189,248,0.3);
    border:2px solid rgba(255,255,255,0.3);
    font-size:18px;
    animation:pulse 2s ease-in-out infinite;
  ">🛸</div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
})

const pathIcon = L.divIcon({
  className: '',
  html: `<div style="width:6px;height:6px;background:#38bdf8;border-radius:50%;opacity:0.5;"></div>`,
  iconSize: [6, 6],
  iconAnchor: [3, 3],
})

function MapAutoCenter({ position }) {
  const map = useMap()
  useEffect(() => {
    if (position) {
      map.setView([position.latitude, position.longitude], map.getZoom(), { animate: true })
    }
  }, [position, map])
  return null
}

export default function ISSMap({ issData, issHistory }) {
  const trajectoryPoints = issHistory.map(p => [p.latitude, p.longitude])

  return (
    <div className="glass rounded-2xl overflow-hidden border border-white/10">
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/5">
        <div>
          <h2 className="font-semibold text-[var(--text-primary)] text-sm">Live Trajectory Map</h2>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Tracking {issHistory.length}/15 positions
          </p>
        </div>
        {issData && (
          <div className="text-xs font-mono text-sky-400 bg-sky-400/10 px-3 py-1.5 rounded-lg">
            {issData.latitude?.toFixed(3)}°, {issData.longitude?.toFixed(3)}°
          </div>
        )}
      </div>

      <div style={{ height: '420px' }}>
        <MapContainer
          center={issData ? [issData.latitude, issData.longitude] : [0, 0]}
          zoom={3}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />

          {/* Trajectory path */}
          {trajectoryPoints.length > 1 && (
            <Polyline
              positions={trajectoryPoints}
              pathOptions={{
                color: '#38bdf8',
                weight: 2,
                opacity: 0.6,
                dashArray: '6 4',
              }}
            />
          )}

          {/* History dots */}
          {issHistory.slice(0, -1).map((p, i) => (
            <Marker key={i} position={[p.latitude, p.longitude]} icon={pathIcon}>
              <Popup>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '12px', color: '#e2e8f0', background: '#0d1224', padding: '4px' }}>
                  <div>Lat: {p.latitude?.toFixed(4)}</div>
                  <div>Lon: {p.longitude?.toFixed(4)}</div>
                  <div>Alt: {p.altitude?.toFixed(1)} km</div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Current ISS position */}
          {issData && (
            <Marker position={[issData.latitude, issData.longitude]} icon={issIcon}>
              <Popup>
                <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', color: '#e2e8f0', background: '#0d1224', padding: '6px', minWidth: '160px' }}>
                  <div style={{ fontWeight: 700, color: '#38bdf8', marginBottom: '6px' }}>🛸 ISS Live</div>
                  <div>📍 {issData.location}</div>
                  <div>⬆ {issData.altitude?.toFixed(1)} km</div>
                  <div>⚡ {issData.velocity?.toFixed(0)} km/h</div>
                  <div style={{ marginTop: '4px', color: '#64748b', fontSize: '11px' }}>
                    {new Date(issData.fetchedAt).toLocaleTimeString()}
                  </div>
                </div>
              </Popup>
            </Marker>
          )}

          {issData && <MapAutoCenter position={issData} />}
        </MapContainer>
      </div>
    </div>
  )
}
