import { motion } from 'framer-motion';
import { Activity, Users, Video, TrendingUp } from 'lucide-react';

const IntelligenceWidgets = () => {
  return (
    <div className="space-y-3">
      {/* Congestion Index Gauge */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-4 h-4 text-warning" />
          <span className="font-semibold text-sm">City Traffic Health</span>
        </div>
        
        <div className="relative">
          {/* Gauge Background */}
          <div className="h-24 flex items-center justify-center">
            <svg viewBox="0 0 120 60" className="w-full max-w-[200px]">
              {/* Background arc */}
              <path
                d="M 10 55 A 50 50 0 0 1 110 55"
                fill="none"
                stroke="hsl(var(--secondary))"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Colored segments */}
              <path
                d="M 10 55 A 50 50 0 0 1 40 15"
                fill="none"
                stroke="hsl(var(--success))"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 40 15 A 50 50 0 0 1 80 15"
                fill="none"
                stroke="hsl(var(--warning))"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M 80 15 A 50 50 0 0 1 110 55"
                fill="none"
                stroke="hsl(var(--destructive))"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Needle */}
              <motion.line
                x1="60"
                y1="55"
                x2="60"
                y2="15"
                stroke="hsl(var(--foreground))"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ rotate: -90 }}
                animate={{ rotate: 15 }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ transformOrigin: '60px 55px' }}
              />
              {/* Center dot */}
              <circle cx="60" cy="55" r="5" fill="hsl(var(--foreground))" />
            </svg>
          </div>
          
          {/* Value Display */}
          <div className="text-center -mt-2">
            <div className="text-2xl font-bold text-warning">85%</div>
            <div className="text-xs text-muted-foreground">Moderate Congestion</div>
          </div>
        </div>
      </div>

      {/* Junction Attendance */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-info" />
          <span className="font-semibold text-sm">Junction Attendance</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-3xl font-bold text-foreground">780</span>
            <span className="text-muted-foreground text-sm">/ 1000</span>
          </div>
          
          {/* Progress Bar */}
          <div className="h-3 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-info to-primary"
              initial={{ width: 0 }}
              animate={{ width: '78%' }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          
          <div className="text-xs text-muted-foreground">
            78% Junctions Manned
          </div>

          {/* Mini Stats */}
          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-border">
            <div className="text-center">
              <div className="text-lg font-bold text-success">142</div>
              <div className="text-xs text-muted-foreground">On Duty</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-warning">78</div>
              <div className="text-xs text-muted-foreground">Break</div>
            </div>
          </div>
        </div>
      </div>

      {/* CCTV Grid */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-3">
          <Video className="w-4 h-4 text-destructive" />
          <span className="font-semibold text-sm">Live CCTV Feeds</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: 'Silk Board', img: 'https://images.unsplash.com/photo-1515861461225-1488dfdaf0a8?w=200&h=120&fit=crop' },
            { name: 'Hebbal', img: 'https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=200&h=120&fit=crop' },
            { name: 'Marathahalli', img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=200&h=120&fit=crop' },
            { name: 'Electronic City', img: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=200&h=120&fit=crop' },
          ].map((feed, i) => (
            <motion.div
              key={feed.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-lg overflow-hidden aspect-video group cursor-pointer"
            >
              <img
                src={feed.img}
                alt={feed.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {/* Live Badge */}
              <div className="absolute top-1 right-1 bg-destructive text-destructive-foreground text-[8px] px-1.5 py-0.5 rounded flex items-center gap-1">
                <motion.div
                  className="w-1 h-1 bg-white rounded-full"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                LIVE
              </div>
              {/* Name Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-1">
                <span className="text-[10px] text-white font-medium">{feed.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-card rounded-xl border border-border p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-success" />
          <span className="font-semibold text-sm">Today's Stats</span>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Challans Issued</span>
            <span className="font-medium text-foreground">1,247</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Accidents Reported</span>
            <span className="font-medium text-warning">23</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Green Waves Activated</span>
            <span className="font-medium text-success">8</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Avg Response Time</span>
            <span className="font-medium text-info">4.2 min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelligenceWidgets;
