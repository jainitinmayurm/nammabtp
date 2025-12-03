import { useState } from "react";
import { MapPin, Layers, Navigation, AlertTriangle, Construction, Droplets, Car } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LiveMapProps {
  language: "en" | "kn";
}

const LiveMap = ({ language }: LiveMapProps) => {
  const [activeLayer, setActiveLayer] = useState<string[]>(["traffic"]);

  const content = {
    en: {
      title: "Live Traffic Map",
      jurisdiction: "You are in Hulimavu Traffic Limits",
      layers: "Map Layers",
      vip: "VIP Movement",
      construction: "Infrastructure",
      accidents: "Accidents",
      waterlog: "Waterlogging",
      locating: "Locating...",
      tapToExpand: "Tap map to expand",
    },
    kn: {
      title: "ಲೈವ್ ಟ್ರಾಫಿಕ್ ನಕ್ಷೆ",
      jurisdiction: "ನೀವು ಹುಳಿಮಾವು ಟ್ರಾಫಿಕ್ ಲಿಮಿಟ್ಸ್‌ನಲ್ಲಿದ್ದೀರಿ",
      layers: "ನಕ್ಷೆ ಲೇಯರ್‌ಗಳು",
      vip: "VIP ಚಲನೆ",
      construction: "ಮೂಲಸೌಕರ್ಯ",
      accidents: "ಅಪಘಾತಗಳು",
      waterlog: "ನೀರು ನಿಲ್ಲುವಿಕೆ",
      locating: "ಪತ್ತೆ ಮಾಡುತ್ತಿದೆ...",
      tapToExpand: "ವಿಸ್ತರಿಸಲು ನಕ್ಷೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ",
    },
  };

  const t = content[language];

  const layers = [
    { id: "vip", label: t.vip, icon: Car, color: "accent" },
    { id: "construction", label: t.construction, icon: Construction, color: "warning" },
    { id: "accidents", label: t.accidents, icon: AlertTriangle, color: "destructive" },
    { id: "waterlog", label: t.waterlog, icon: Droplets, color: "info" },
  ];

  const toggleLayer = (layerId: string) => {
    setActiveLayer((prev) =>
      prev.includes(layerId)
        ? prev.filter((l) => l !== layerId)
        : [...prev, layerId]
    );
  };

  // Mock obstruction data for visual representation
  const obstructions = [
    { id: 1, type: "vip", x: 35, y: 25 },
    { id: 2, type: "construction", x: 60, y: 45 },
    { id: 3, type: "accidents", x: 45, y: 65 },
    { id: 4, type: "waterlog", x: 75, y: 30 },
    { id: 5, type: "construction", x: 25, y: 55 },
  ];

  const getObstructionColor = (type: string) => {
    switch (type) {
      case "vip": return "bg-accent";
      case "construction": return "bg-warning";
      case "accidents": return "bg-destructive";
      case "waterlog": return "bg-info";
      default: return "bg-primary";
    }
  };

  return (
    <div className="space-y-4">
      {/* Map Container */}
      <Card variant="cyber" className="relative overflow-hidden">
        <div className="relative h-[300px] sm:h-[400px] lg:h-[450px] cyber-grid">
          {/* Mock Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 to-background">
            {/* Grid Roads */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Horizontal Roads */}
              <line x1="0" y1="30" x2="100" y2="30" stroke="hsl(var(--border))" strokeWidth="0.5" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="hsl(var(--border))" strokeWidth="0.5" />
              <line x1="0" y1="70" x2="100" y2="70" stroke="hsl(var(--border))" strokeWidth="0.5" />
              {/* Vertical Roads */}
              <line x1="25" y1="0" x2="25" y2="100" stroke="hsl(var(--border))" strokeWidth="0.5" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="hsl(var(--border))" strokeWidth="0.5" />
              <line x1="75" y1="0" x2="75" y2="100" stroke="hsl(var(--border))" strokeWidth="0.5" />
              {/* Diagonal/Ring Road */}
              <path d="M 10,10 Q 50,25 90,10 Q 90,50 90,90 Q 50,75 10,90 Q 10,50 10,10" 
                fill="none" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" />
            </svg>

            {/* Obstructions */}
            {obstructions.map((obs) => (
              activeLayer.includes(obs.type) && (
                <div
                  key={obs.id}
                  className={cn(
                    "absolute w-4 h-4 rounded-full animate-pulse",
                    getObstructionColor(obs.type)
                  )}
                  style={{ left: `${obs.x}%`, top: `${obs.y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <span className="absolute inset-0 rounded-full animate-ping opacity-75"
                    style={{ backgroundColor: "inherit" }}
                  />
                </div>
              )
            ))}

            {/* User Location */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center glow-primary">
                  <Navigation className="w-3 h-3 text-primary-foreground" />
                </div>
                <div className="absolute inset-0 rounded-full bg-primary/30 pulse-ring" />
              </div>
            </div>
          </div>

          {/* Jurisdiction Badge */}
          <div className="absolute top-3 left-3 right-3 sm:right-auto">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-medium truncate">{t.jurisdiction}</span>
            </div>
          </div>

          {/* Scan Line Effect */}
          <div className="absolute inset-0 pointer-events-none scan-line" />

          {/* Map Placeholder Message */}
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
            <span className="text-xs text-muted-foreground bg-background/80 px-3 py-1 rounded-full backdrop-blur-sm">
              {t.tapToExpand}
            </span>
          </div>
        </div>
      </Card>

      {/* Layer Toggles */}
      <Card variant="cyber" className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold">{t.layers}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {layers.map((layer) => {
            const isActive = activeLayer.includes(layer.id);
            const colorClasses = {
              accent: isActive ? "bg-accent/20 border-accent text-accent" : "border-border text-muted-foreground",
              warning: isActive ? "bg-warning/20 border-warning text-warning" : "border-border text-muted-foreground",
              destructive: isActive ? "bg-destructive/20 border-destructive text-destructive" : "border-border text-muted-foreground",
              info: isActive ? "bg-info/20 border-info text-info" : "border-border text-muted-foreground",
            };

            return (
              <button
                key={layer.id}
                onClick={() => toggleLayer(layer.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200",
                  colorClasses[layer.color as keyof typeof colorClasses]
                )}
              >
                <layer.icon className="w-4 h-4 shrink-0" />
                <span className="text-xs font-medium truncate">{layer.label}</span>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default LiveMap;
