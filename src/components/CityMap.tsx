import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet default icon issue in React
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom colored icons
const createColoredIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${color};
      width: 24px;
      height: 24px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 2px solid white;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
};

const purpleIcon = createColoredIcon('#9333ea');
const blueIcon = createColoredIcon('#3b82f6');
const orangeIcon = createColoredIcon('#f97316');
const redIcon = createColoredIcon('#ef4444');

// Bangalore markers data
const markers = [
  // VIP Routes (Purple)
  {
    position: [12.9815, 77.5920] as [number, number],
    icon: purpleIcon,
    popup: "🟣 Governor's Movement. Road Clear.",
    type: 'vip'
  },
  {
    position: [13.0359, 77.5970] as [number, number],
    icon: purpleIcon,
    popup: "🟣 CM Convoy Route. Expect delays.",
    type: 'vip'
  },
  // Waterlogging (Blue)
  {
    position: [12.9177, 77.6238] as [number, number],
    icon: blueIcon,
    popup: "🔵 Severe Waterlogging. Avoid Underpass.",
    type: 'waterlogging'
  },
  // Infrastructure (Orange)
  {
    position: [12.9925, 77.5740] as [number, number],
    icon: orangeIcon,
    popup: "🟠 White-topping in progress.",
    type: 'infrastructure'
  },
  // Accident (Red)
  {
    position: [12.9352, 77.6245] as [number, number],
    icon: redIcon,
    popup: "🔴 Bus Breakdown. Traffic slow.",
    type: 'accident'
  },
];

const CityMap = () => {
  return (
    <div className="w-full h-[60vh] min-h-[400px] rounded-xl overflow-hidden border border-border/50 shadow-lg">
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={12}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker, index) => (
          <Marker
            key={index}
            position={marker.position}
            icon={marker.icon}
          >
            <Popup>
              <div className="font-semibold text-sm">{marker.popup}</div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default CityMap;
