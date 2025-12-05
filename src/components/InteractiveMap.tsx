import { useState } from "react";
import { MapPin, Car, AlertTriangle, Construction, Droplets, Navigation, Layers } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface InteractiveMapProps {
  language: "en" | "kn";
}

const InteractiveMap = ({ language }: InteractiveMapProps) => {
  const [activeLayer, setActiveLayer] = useState<string[]>(["vip", "accident", "construction", "waterlog"]);

  const content = {
    en: {
      jurisdiction: "You are in Hulimavu Traffic Limits",
      layers: "Map Layers",
      vip: "VIP Movement",
      construction: "Infrastructure",
      accidents: "Accidents",
      waterlog: "Waterlogging",
    },
    kn: {
      jurisdiction: "ನೀವು ಹುಳಿಮಾವು ಟ್ರಾಫಿಕ್ ಲಿಮಿಟ್ಸ್‌ನಲ್ಲಿದ್ದೀರಿ",
      layers: "ನಕ್ಷೆ ಲೇಯರ್‌ಗಳು",
      vip: "VIP ಚಲನೆ",
      construction: "ಮೂಲಸೌಕರ್ಯ",
      accidents: "ಅಪಘಾತಗಳು",
      waterlog: "ನೀರು ನಿಲ್ಲುವಿಕೆ",
    },
  };

  const t = content[language];

  const obstructions = [
    { id: 1, type: "vip", x: 45, y: 25, label: language === "en" ? "Governor's Route" : "ರಾಜ್ಯಪಾಲರ ಮಾರ್ಗ" },
    { id: 2, type: "accident", x: 65, y: 20, label: language === "en" ? "Bus Breakdown - Hebbal" : "ಬಸ್ ಕೆಟ್ಟುಹೋಗಿದೆ - ಹೆಬ್ಬಾಳ" },
    { id: 3, type: "construction", x: 70, y: 75, label: language === "en" ? "Metro Work - Silk Board" : "ಮೆಟ್ರೋ ಕಾಮಗಾರಿ" },
    { id: 4, type: "waterlog", x: 72, y: 55, label: language === "en" ? "Waterlogging - Koramangala" : "ನೀರು ನಿಲ್ಲುವಿಕೆ" },
  ];

  const layers = [
    { id: "vip", label: t.vip, icon: Car, color: "accent" },
    { id: "construction", label: t.construction, icon: Construction, color: "warning" },
    { id: "accident", label: t.accidents, icon: AlertTriangle, color: "destructive" },
    { id: "waterlog", label: t.waterlog, icon: Droplets, color: "info" },
  ];

  const toggleLayer = (layerId: string) => {
    setActiveLayer((prev) =>
      prev.includes(layerId) ? prev.filter((l) => l !== layerId) : [...prev, layerId]
    );
  };

  const getObstructionColor = (type: string) => {
    switch (type) {
      case "vip": return "bg-accent";
      case "construction": return "bg-warning";
      case "accident": return "bg-destructive";
      case "waterlog": return "bg-info";
      default: return "bg-primary";
    }
  };

  return (
    <div className="space-y-4">
      <Card variant="cyber" className="relative overflow-hidden">
        <div className="relative h-[60vh] min-h-[500px] cyber-grid">
          {/* Map Background with Grid */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 to-background">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Horizontal Roads */}
              <line x1="0" y1="30" x2="100" y2="30" stroke="hsl(var(--border))" strokeWidth="0.3" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="hsl(var(--border))" strokeWidth="0.3" />
              <line x1="0" y1="70" x2="100" y2="70" stroke="hsl(var(--border))" strokeWidth="0.3" />
              {/* Vertical Roads */}
              <line x1="25" y1="0" x2="25" y2="100" stroke="hsl(var(--border))" strokeWidth="0.3" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="hsl(var(--border))" strokeWidth="0.3" />
              <line x1="75" y1="0" x2="75" y2="100" stroke="hsl(var(--border))" strokeWidth="0.3" />
              {/* Outer Ring Road */}
              <path d="M 10,10 Q 50,25 90,10 Q 90,50 90,90 Q 50,75 10,90 Q 10,50 10,10" 
                fill="none" stroke="hsl(var(--primary) / 0.3)" strokeWidth="1" />
            </svg>

            {/* Obstructions */}
            {obstructions.map((obs) => (
              activeLayer.includes(obs.type) && (
                <div
                  key={obs.id}
                  className="absolute group cursor-pointer"
                  style={{ left: `${obs.x}%`, top: `${obs.y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className={cn("w-5 h-5 rounded-full animate-pulse", getObstructionColor(obs.type))}>
                    <span className="absolute inset-0 rounded-full animate-ping opacity-75" style={{ backgroundColor: "inherit" }} />
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-background/95 border border-border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    {obs.label}
                  </div>
                </div>
              )
            ))}

            {/* User Location */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center glow-primary">
                  <Navigation className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="absolute inset-0 rounded-full bg-primary/30 pulse-ring" />
              </div>
            </div>
          </div>

          {/* Jurisdiction Badge */}
          <div className="absolute top-3 left-3 right-3 sm:right-auto z-10">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-medium truncate">{t.jurisdiction}</span>
            </div>
          </div>

          {/* Scan Line Effect */}
          <div className="absolute inset-0 pointer-events-none scan-line" />

          {/* Legend */}
          <div className="absolute bottom-3 left-3 z-10">
            <div className="flex flex-wrap gap-2 p-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border">
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-accent" /><span className="text-xs text-muted-foreground">VIP</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-destructive" /><span className="text-xs text-muted-foreground">Accident</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-warning" /><span className="text-xs text-muted-foreground">Work</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-info" /><span className="text-xs text-muted-foreground">Water</span></div>
            </div>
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

export default InteractiveMap;
