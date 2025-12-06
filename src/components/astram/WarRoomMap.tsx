import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Layers, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import 'leaflet/dist/leaflet.css';

// Custom icon creators
const createIcon = (emoji: string, size: number = 30, isPulsing: boolean = false) => {
  return L.divIcon({
    html: `
      <div style="
        font-size: ${size}px;
        display: flex;
        align-items: center;
        justify-content: center;
        ${isPulsing ? 'animation: pulse 1s infinite;' : ''}
      ">
        ${emoji}
      </div>
      <style>
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
      </style>
    `,
    className: 'custom-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

// Live asset data with animation states
interface LiveAsset {
  id: string;
  type: 'hoysala' | 'cheetah' | 'ambulance' | 'drone';
  position: [number, number];
  label: string;
  status: 'active' | 'idle' | 'critical';
  stoppedTime?: number;
}

const initialAssets: LiveAsset[] = [
  { id: 'h1', type: 'hoysala', position: [12.9352, 77.6245], label: 'Hoysala-12', status: 'active' },
  { id: 'h2', type: 'hoysala', position: [12.9150, 77.6400], label: 'Hoysala-07', status: 'active' },
  { id: 'h3', type: 'hoysala', position: [12.9550, 77.5900], label: 'Hoysala-23', status: 'idle' },
  { id: 'c1', type: 'cheetah', position: [12.9279, 77.6271], label: 'Cheetah-05', status: 'active' },
  { id: 'c2', type: 'cheetah', position: [12.9400, 77.6100], label: 'Cheetah-11', status: 'active' },
  { id: 'c3', type: 'cheetah', position: [12.9200, 77.5800], label: 'Cheetah-18', status: 'idle' },
  { id: 'a1', type: 'ambulance', position: [12.9300, 77.6150], label: 'AMB-108-KA01', status: 'active' },
  { id: 'a2', type: 'ambulance', position: [12.9500, 77.6300], label: 'AMB-108-KA02', status: 'critical' },
  { id: 'd1', type: 'drone', position: [12.9350, 77.6900], label: 'Drone-ORR-01', status: 'active' },
];

// Ambulance route for Green Wave
const ambulanceRoute: [number, number][] = [
  [12.9300, 77.6150],
  [12.9320, 77.6200],
  [12.9340, 77.6250],
  [12.9360, 77.6300],
  [12.9380, 77.6350],
];

const MovingAssets = ({ assets, showGreenWave }: { assets: LiveAsset[], showGreenWave: boolean }) => {
  const map = useMap();
  const [positions, setPositions] = useState<{[key: string]: [number, number]}>({});

  useEffect(() => {
    // Initialize positions
    const initial: {[key: string]: [number, number]} = {};
    assets.forEach(asset => {
      initial[asset.id] = asset.position;
    });
    setPositions(initial);

    // Animate moving assets
    const interval = setInterval(() => {
      setPositions(prev => {
        const newPos = { ...prev };
        assets.forEach(asset => {
          if (asset.status === 'active' && asset.type !== 'ambulance') {
            const current = newPos[asset.id] || asset.position;
            const delta = (Math.random() - 0.5) * 0.002;
            newPos[asset.id] = [
              current[0] + delta,
              current[1] + delta * 0.8,
            ];
          }
        });
        return newPos;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [assets]);

  const getIcon = (asset: LiveAsset) => {
    const icons = {
      hoysala: '🚓',
      cheetah: '🏍️',
      ambulance: '🚑',
      drone: '🚁',
    };
    const isPulsing = asset.status === 'critical';
    return createIcon(icons[asset.type], 28, isPulsing);
  };

  return (
    <>
      {/* Green Wave Route */}
      {showGreenWave && (
        <Polyline
          positions={ambulanceRoute}
          pathOptions={{
            color: '#22c55e',
            weight: 5,
            opacity: 0.8,
            dashArray: '10, 10',
          }}
        />
      )}

      {/* Asset Markers */}
      {assets.map(asset => {
        const pos = positions[asset.id] || asset.position;
        return (
          <Marker
            key={asset.id}
            position={pos}
            icon={getIcon(asset)}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[150px]">
                <div className="font-bold text-sm">{asset.label}</div>
                <div className="text-xs text-muted-foreground capitalize">{asset.type} Unit</div>
                <div className={`text-xs mt-1 px-2 py-0.5 rounded-full inline-block ${
                  asset.status === 'active' ? 'bg-success/20 text-success' :
                  asset.status === 'critical' ? 'bg-destructive/20 text-destructive' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {asset.status === 'critical' ? '⚠️ STOPPED >2min' : asset.status.toUpperCase()}
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
};

const WarRoomMap = () => {
  const [showGreenWave, setShowGreenWave] = useState(false);
  const [assets] = useState<LiveAsset[]>(initialAssets);

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden h-[400px] md:h-[500px]">
      {/* Map Header */}
      <div className="bg-secondary/50 px-4 py-2 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Map className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">War Room - Live Assets</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-7 px-2">
            <Layers className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-7 px-2">
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative h-[calc(100%-44px)]">
        <MapContainer
          center={[12.9352, 77.6245]}
          zoom={13}
          className="h-full w-full"
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />
          <MovingAssets assets={assets} showGreenWave={showGreenWave} />
        </MapContainer>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-md rounded-lg p-3 border border-border z-[1000]">
          <div className="text-xs font-semibold mb-2 text-foreground">Live Units</div>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span>🚓</span>
              <span className="text-muted-foreground">Hoysala Patrol</span>
              <span className="ml-auto text-success">3</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🏍️</span>
              <span className="text-muted-foreground">Cheetah Bikes</span>
              <span className="ml-auto text-success">3</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🚑</span>
              <span className="text-muted-foreground">Ambulances</span>
              <span className="ml-auto text-warning">2</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🚁</span>
              <span className="text-muted-foreground">Drones</span>
              <span className="ml-auto text-info">1</span>
            </div>
          </div>
        </div>

        {/* Green Wave Indicator */}
        <AnimatePresence>
          {showGreenWave && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-3 left-1/2 -translate-x-1/2 bg-success/90 text-success-foreground px-4 py-2 rounded-full text-sm font-medium z-[1000] flex items-center gap-2"
            >
              <motion.div
                className="w-2 h-2 bg-white rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              Green Wave Active - Signals Cleared
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WarRoomMap;
