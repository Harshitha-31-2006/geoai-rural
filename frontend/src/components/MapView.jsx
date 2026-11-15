import React, { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import StatusBadge from './StatusBadge';
import { formatDate, getCategoryIcon } from '../utils/helpers';
import { useLanguage } from '../context/LanguageContext';

// Fix Leaflet default icon in Vite
import markerIconPng from 'leaflet/dist/images/marker-icon.png';
import markerShadowPng from 'leaflet/dist/images/marker-shadow.png';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconUrl: markerIconPng, shadowUrl: markerShadowPng });

// Colored div icons for complaint status
const createStatusIcon = (status) => {
  const colors = { Pending: '#f59e0b', 'In Progress': '#3b82f6', Resolved: '#22c55e' };
  const color = colors[status] || '#6b7280';
  return L.divIcon({
    className: '',
    html: `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:2.5px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);" />`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  });
};

function DistrictController({ selectedDistrict, complaints }) {
  const map = useMap();
  useEffect(() => {
    if (selectedDistrict && complaints.length > 0) {
      const filtered = complaints.filter(c => c.district?.toLowerCase().includes(selectedDistrict.toLowerCase()));
      if (filtered.length > 0) {
        const lats = filtered.map(c => c.latitude);
        const lngs = filtered.map(c => c.longitude);
        const bounds = [[Math.min(...lats), Math.min(...lngs)], [Math.max(...lats), Math.max(...lngs)]];
        map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
      }
    }
  }, [selectedDistrict, complaints, map]);
  return null;
}

export default function MapView({ complaints = [], selectedDistrict, onMarkerClick, height = '500px' }) {
  const AP_CENTER = [15.9129, 79.7400];
  const { t, tCategory, tStatus, tComplaintDesc, tDistrict, tLocation } = useLanguage();

  const filteredComplaints = selectedDistrict
    ? complaints.filter(c => c.district?.toLowerCase().includes(selectedDistrict.toLowerCase()))
    : complaints;

  return (
    <div style={{ height, width: '100%' }} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <MapContainer
        center={AP_CENTER}
        zoom={7}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {selectedDistrict && <DistrictController selectedDistrict={selectedDistrict} complaints={filteredComplaints} />}

        {filteredComplaints.map((c) => (
          c.latitude && c.longitude ? (
            <Marker
              key={c._id || c.complaintId}
              position={[c.latitude, c.longitude]}
              icon={createStatusIcon(c.status)}
            >
              <Popup maxWidth={280}>
                <div className="text-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base">{getCategoryIcon(c.category)}</span>
                    <div>
                      <p className="font-semibold text-gray-800 text-xs">{tCategory(c.category)}</p>
                      <p className="text-xs font-mono text-green-600">{c.complaintId}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                    {(() => {
                      const desc = tComplaintDesc ? tComplaintDesc(c.description) : c.description;
                      return desc ? `${desc.substring(0, 100)}${desc.length > 100 ? '...' : ''}` : '';
                    })()}
                  </p>
                  <div className="text-xs text-gray-500 space-y-0.5 mb-2">
                    <p>📍 {[
                      tLocation ? tLocation(c.village) : c.village,
                      tLocation ? tLocation(c.mandal) : c.mandal,
                      tDistrict ? tDistrict(c.district) : c.district
                    ].filter(Boolean).join(', ')}</p>
                    <p>📅 {formatDate(c.date || c.createdAt)}</p>
                    {c.status === 'Resolved' && c.resolvedAt && (
                      <p>✅ {t('common.status', 'Status')}: {tStatus('Resolved')} ({formatDate(c.resolvedAt)})</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3 gap-2">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      c.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                      c.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {tStatus(c.status)}
                    </span>
                    <div className="flex gap-2">
                      {c.latitude && c.longitude && (
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${c.latitude},${c.longitude}`}
                          target="_blank" rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline"
                        >
                          {t('villageMap.getDirections', 'Get Directions')} ↗
                        </a>
                      )}
                      {onMarkerClick && (
                        <button onClick={() => onMarkerClick(c)} className="text-xs text-green-700 font-medium hover:underline">
                          {t('common.details', 'View Details')}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ) : null
        ))}
      </MapContainer>
    </div>
  );
}
