import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { PotholeReport } from '../types';
import { Calendar, MapPin, AlertCircle } from 'lucide-react';

// Fix for default marker icons in Leaflet with React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapComponentProps {
  reports: PotholeReport[];
  center?: [number, number];
  zoom?: number;
}

const MapComponent: React.FC<MapComponentProps> = ({
  reports,
  center = [12.9716, 77.5946],
  zoom = 12
}) => {
  return (
    <MapContainer center={center} zoom={zoom} className="rounded-2xl overflow-hidden shadow-inner">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {reports.map((report) => (
        <Marker key={report.id} position={[report.location.lat, report.location.lng]}>
          <Popup className="custom-popup">
            <div className="w-48 overflow-hidden rounded-lg">
              <img
                src={report.image}
                alt="Pothole"
                className="w-full h-24 object-cover mb-2"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-xs font-semibold uppercase text-neutral-500">
                  <AlertCircle size={12} />
                  <span>{report.severity} Severity</span>
                </div>
                <p className="text-sm font-medium line-clamp-2">{report.description}</p>
                <div className="flex items-center gap-1 text-[10px] text-neutral-400">
                  <MapPin size={10} />
                  <span className="truncate">{report.location.address}</span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapComponent;
