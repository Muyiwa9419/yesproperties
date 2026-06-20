import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

// Default Leaflet marker icons reference image paths that don't resolve
// correctly under Vite's bundling — rebuild the icon with explicit CDN URLs.
const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function PropertyMap({ location, title }) {
  const position = [location.lat, location.lng];

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-2.5 p-5 border-b border-taupe/60">
        <MapPin className="w-4.5 h-4.5 text-clay-500" />
        <div>
          <h3 className="font-display text-lg font-600 text-charcoal">Location</h3>
          <p className="text-xs text-charcoal/50">{location.area}, {location.city}, {location.state}</p>
        </div>
      </div>
      <div className="h-72">
        <MapContainer center={position} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position} icon={markerIcon}>
            <Popup>{title}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}
