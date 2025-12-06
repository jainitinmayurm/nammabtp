import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

interface CityMapProps {
  language?: 'en' | 'kn';
}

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

// Translations
const translations = {
  en: {
    legendTitle: "Map Legend",
    vip: "VIP Movement",
    infra: "Infrastructure",
    accident: "Accidents",
    water: "Waterlogging",
  },
  kn: {
    legendTitle: "ನಕ್ಷೆ ವಿವರ",
    vip: "ವಿಐಪಿ ಸಂಚಾರ",
    infra: "ಕಾಮಗಾರಿ",
    accident: "ಅಪಘಾತ",
    water: "ಜಲಾವೃತ",
  }
};

// Bangalore markers data with bilingual popups
const getMarkers = (lang: 'en' | 'kn') => [
  // VIP Routes (Purple)
  {
    position: [12.9815, 77.5920] as [number, number],
    icon: purpleIcon,
    popup: lang === 'kn' 
      ? "🟣 ರಾಜಭವನ: ರಾಜ್ಯಪಾಲರ ಸಂಚಾರ (Governor's Route)" 
      : "🟣 Governor's Movement. Road Clear.",
    type: 'vip'
  },
  {
    position: [13.0359, 77.5970] as [number, number],
    icon: purpleIcon,
    popup: lang === 'kn' 
      ? "🟣 ಮುಖ್ಯಮಂತ್ರಿ ಕಾನ್ವಾಯ್ ಮಾರ್ಗ (CM Convoy)" 
      : "🟣 CM Convoy Route. Expect delays.",
    type: 'vip'
  },
  // Waterlogging (Blue)
  {
    position: [12.9177, 77.6238] as [number, number],
    icon: blueIcon,
    popup: lang === 'kn' 
      ? "🔵 ತೀವ್ರ ಜಲಾವೃತ. ಅಂಡರ್‌ಪಾಸ್ ತಪ್ಪಿಸಿ (Severe Waterlogging)" 
      : "🔵 Severe Waterlogging. Avoid Underpass.",
    type: 'waterlogging'
  },
  // Infrastructure (Orange)
  {
    position: [12.9925, 77.5740] as [number, number],
    icon: orangeIcon,
    popup: lang === 'kn' 
      ? "🟠 ವೈಟ್-ಟಾಪಿಂಗ್ ಪ್ರಗತಿಯಲ್ಲಿದೆ (White-topping)" 
      : "🟠 White-topping in progress.",
    type: 'infrastructure'
  },
  // Accident (Red)
  {
    position: [12.9352, 77.6245] as [number, number],
    icon: redIcon,
    popup: lang === 'kn' 
      ? "🔴 ಬಸ್ ಕೆಟ್ಟಿದೆ. ಸಂಚಾರ ನಿಧಾನ (Bus Breakdown)" 
      : "🔴 Bus Breakdown. Traffic slow.",
    type: 'accident'
  },
];

const CityMap = ({ language = 'en' }: CityMapProps) => {
  const t = translations[language];
  const markers = getMarkers(language);

  return (
    <div className="w-full h-[50vh] min-h-[350px] rounded-2xl overflow-hidden border border-primary/30 shadow-2xl relative group">
      {/* Cyber glow effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-info/10 pointer-events-none z-10 rounded-2xl" />
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 via-info/20 to-primary/20 rounded-2xl blur-sm opacity-60 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
      
      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={12}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        className="rounded-2xl [&_.leaflet-tile-pane]:invert [&_.leaflet-tile-pane]:hue-rotate-180 [&_.leaflet-tile-pane]:brightness-95 [&_.leaflet-tile-pane]:contrast-90 [&_.leaflet-tile-pane]:saturate-150"
      >
        {/* Standard OSM with CSS filter for cyber-blue effect */}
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
      
      {/* Map Legend - positioned inside map */}
      <div className="absolute bottom-3 left-3 right-3 z-[1000] bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700 p-3 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="font-semibold text-xs text-primary">{t.legendTitle}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-purple-500/50 bg-purple-500/10">
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-xs text-purple-400 font-medium">{t.vip}</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-orange-500/50 bg-orange-500/10">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-xs text-orange-400 font-medium">{t.infra}</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-red-500/50 bg-red-500/10">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs text-red-400 font-medium">{t.accident}</span>
          </div>
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg border border-cyan-500/50 bg-cyan-500/10">
            <div className="w-3 h-3 rounded-full bg-cyan-500" />
            <span className="text-xs text-cyan-400 font-medium">{t.water}</span>
          </div>
        </div>
      </div>
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-primary/50 rounded-tl-2xl pointer-events-none z-20" />
      <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-primary/50 rounded-tr-2xl pointer-events-none z-20" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-info/50 rounded-bl-2xl pointer-events-none z-20" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-info/50 rounded-br-2xl pointer-events-none z-20" />
    </div>
  );
};

export default CityMap;
