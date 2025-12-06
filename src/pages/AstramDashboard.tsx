import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, LogOut, Bell, Settings, Activity,
  Radio, AlertTriangle, Users, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import WarRoomMap from '@/components/astram/WarRoomMap';
import PublicEyeFeed from '@/components/astram/PublicEyeFeed';
import IntelligenceWidgets from '@/components/astram/IntelligenceWidgets';
import BroadcastControl from '@/components/astram/BroadcastControl';

const AstramDashboard = () => {
  const navigate = useNavigate();
  const [activeAlerts, setActiveAlerts] = useState(3);

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Header Bar */}
      <header className="h-14 bg-card/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-primary/20 to-warning/20 rounded-lg flex items-center justify-center border border-primary/30">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground">ASTraM Command Center</h1>
            <p className="text-xs text-muted-foreground">Advanced Street Traffic Management</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Live Status */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-success/10 border border-success/30 rounded-full">
            <motion.div
              className="w-2 h-2 bg-success rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs font-medium text-success">LIVE</span>
          </div>

          {/* Active Alerts */}
          <Button
            variant="ghost"
            size="sm"
            className="relative"
          >
            <Bell className="w-4 h-4" />
            {activeAlerts > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                {activeAlerts}
              </span>
            )}
          </Button>

          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-destructive hover:text-destructive"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Main Bento Grid Layout */}
      <div className="p-3 md:p-4 space-y-3 md:space-y-4">
        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3"
        >
          <StatCard
            icon={<Radio className="w-4 h-4" />}
            label="Active Units"
            value="47"
            subtext="On Patrol"
            color="primary"
          />
          <StatCard
            icon={<AlertTriangle className="w-4 h-4" />}
            label="Open Incidents"
            value="12"
            subtext="Pending"
            color="warning"
          />
          <StatCard
            icon={<Users className="w-4 h-4" />}
            label="Citizen Reports"
            value="28"
            subtext="Today"
            color="info"
          />
          <StatCard
            icon={<Zap className="w-4 h-4" />}
            label="Response Time"
            value="4.2m"
            subtext="Average"
            color="success"
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 md:gap-4">
          {/* Left Sidebar - Public Eye Feed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 order-2 lg:order-1"
          >
            <PublicEyeFeed />
          </motion.div>

          {/* Center - War Room Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <WarRoomMap />
          </motion.div>

          {/* Right Sidebar - Intelligence Widgets */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3 order-3"
          >
            <IntelligenceWidgets />
          </motion.div>
        </div>

        {/* Bottom - Broadcast Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <BroadcastControl />
        </motion.div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext: string;
  color: 'primary' | 'warning' | 'info' | 'success';
}

const StatCard = ({ icon, label, value, subtext, color }: StatCardProps) => {
  const colorClasses = {
    primary: 'text-primary border-primary/30 bg-primary/5',
    warning: 'text-warning border-warning/30 bg-warning/5',
    info: 'text-info border-info/30 bg-info/5',
    success: 'text-success border-success/30 bg-success/5',
  };

  return (
    <div className={`p-3 rounded-xl border ${colorClasses[color]} backdrop-blur-sm`}>
      <div className="flex items-center gap-2 mb-1">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className="text-xl md:text-2xl font-bold text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground">{subtext}</div>
    </div>
  );
};

export default AstramDashboard;
