import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface InteractiveMapProps {
  language: "en" | "kn";
}

// Fix Leaflet default marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom marker icons
const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="width:24px;height:24px;background:${color};border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const vipIcon = createCustomIcon("#a855f7");
const accidentIcon = createCustomIcon("#ef4444");
const constructionIcon = createCustomIcon("#f97316");
const waterlogIcon = createCustomIcon("#06b6d4");

const obstructions = [
  { id: 1, type: "vip", position: [12.9815, 77.592] as [number, number], title: "Governor's Route", titleKn: "ರಾಜ್ಯಪಾಲರ ಮಾರ್ಗ", desc: "VIP Movement - Avoid Raj Bhavan area", descKn: "VIP ಚಲನೆ - ರಾಜ್ ಭವನ ಪ್ರದೇಶವನ್ನು ತಪ್ಪಿಸಿ", icon: vipIcon },
  { id: 2, type: "accident", position: [13.0359, 77.597] as [number, number], title: "Bus Breakdown", titleKn: "ಬಸ್ ಕೆಟ್ಟುಹೋಗಿದೆ", desc: "Heavy traffic near Hebbal flyover", descKn: "ಹೆಬ್ಬಾಳ ಮೇಲ್ಸೇತುವೆ ಬಳಿ ಭಾರಿ ದಟ್ಟಣೆ", icon: accidentIcon },
  { id: 3, type: "construction", position: [12.9177, 77.6238] as [number, number], title: "Metro Work", titleKn: "ಮೆಟ್ರೋ ಕಾಮಗಾರಿ", desc: "Silk Board Junction - Expected completion: March 2025", descKn: "ಸಿಲ್ಕ್ ಬೋರ್ಡ್ ಜಂಕ್ಷನ್", icon: constructionIcon },
  { id: 4, type: "waterlog", position: [12.9352, 77.6245] as [number, number], title: "Knee Deep Water", titleKn: "ಮೊಣಕಾಲಿನಷ್ಟು ನೀರು", desc: "Koramangala underpass flooded", descKn: "ಕೋರಮಂಗಲ ಅಂಡರ್‌ಪಾಸ್ ಮುಳುಗಿದೆ", icon: waterlogIcon },
];

const MapController = () => {
  const map = useMap();
  useEffect(() => { map.invalidateSize(); }, [map]);
  return null;
};

const InteractiveMap = ({ language }: InteractiveMapProps) => {
  const t = {
    en: { jurisdiction: "You are in Hulimavu Traffic Limits" },
    kn: { jurisdiction: "ನೀವು ಹುಳಿಮಾವು ಟ್ರಾಫಿಕ್ ಲಿಮಿಟ್ಸ್‌ನಲ್ಲಿದ್ದೀರಿ" },
  }[language];

  return (
    <Card variant="cyber" className="relative overflow-hidden">
      <div className="relative h-[350px] sm:h-[400px]">
        <MapContainer center={[12.9716, 77.5946]} zoom={12} style={{ height: "100%", width: "100%" }} className="z-0">
          <MapController />
          <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          {obstructions.map((obs) => (
            <Marker key={obs.id} position={obs.position} icon={obs.icon}>
              <Popup>
                <div className="p-1">
                  <h3 className="font-semibold">{language === "en" ? obs.title : obs.titleKn}</h3>
                  <p className="text-sm mt-1">{language === "en" ? obs.desc : obs.descKn}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
        <div className="absolute top-3 left-3 right-3 sm:right-auto z-[1000]">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <span className="text-xs sm:text-sm font-medium truncate">{t.jurisdiction}</span>
          </div>
        </div>
        <div className="absolute bottom-3 left-3 z-[1000]">
          <div className="flex flex-wrap gap-2 p-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border">
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-accent" /><span className="text-xs text-muted-foreground">VIP</span></div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-destructive" /><span className="text-xs text-muted-foreground">Accident</span></div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-warning" /><span className="text-xs text-muted-foreground">Construction</span></div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-info" /><span className="text-xs text-muted-foreground">Waterlog</span></div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default InteractiveMap;
