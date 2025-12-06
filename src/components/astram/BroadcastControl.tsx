import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Zap, Send, AlertTriangle, MapPin, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const BroadcastControl = () => {
  const { toast } = useToast();
  const [alertMessage, setAlertMessage] = useState('');
  const [isGreenWaveActive, setIsGreenWaveActive] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleGreenWave = () => {
    setIsGreenWaveActive(true);
    
    toast({
      title: "🟢 Green Wave Activated",
      description: "Signals cleared for Ambulance KA-01-EA-1234. Route: Koramangala → Victoria Hospital",
    });

    // Auto-deactivate after 30 seconds
    setTimeout(() => {
      setIsGreenWaveActive(false);
      toast({
        title: "Green Wave Complete",
        description: "Ambulance has reached destination. Signals restored.",
      });
    }, 10000);
  };

  const handleMassAlert = () => {
    if (!alertMessage.trim()) {
      toast({
        title: "Error",
        description: "Please enter an alert message",
        variant: "destructive",
      });
      return;
    }

    setIsSending(true);
    
    // Simulate sending
    setTimeout(() => {
      setIsSending(false);
      setAlertMessage('');
      
      toast({
        title: "📢 Alert Broadcast Sent",
        description: `Message sent to all users within 5km radius`,
      });
    }, 1500);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <div className="bg-secondary/50 px-4 py-2 border-b border-border flex items-center gap-2">
        <Radio className="w-4 h-4 text-primary" />
        <span className="font-semibold text-sm">Broadcast & Control Center</span>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Green Wave Control */}
          <div className="bg-secondary/30 rounded-lg p-4 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-success" />
              <span className="font-medium text-sm">Emergency Green Wave</span>
            </div>
            
            <p className="text-xs text-muted-foreground mb-4">
              Clear all traffic signals along ambulance route for emergency passage.
            </p>

            <AnimatePresence mode="wait">
              {!isGreenWaveActive ? (
                <motion.div
                  key="inactive"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Button
                    onClick={handleGreenWave}
                    className="w-full bg-success hover:bg-success/90 text-success-foreground"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Activate Green Wave
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="active"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <div className="bg-success/20 border border-success/30 rounded-lg p-3 flex items-center gap-3">
                    <motion.div
                      className="w-3 h-3 bg-success rounded-full"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                    <div>
                      <div className="text-sm font-medium text-success">Green Wave Active</div>
                      <div className="text-xs text-muted-foreground">KA-01-EA-1234 • Koramangala → Victoria Hospital</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>5 signals cleared • ETA: 4 mins</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mass Alert */}
          <div className="bg-secondary/30 rounded-lg p-4 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-warning" />
              <span className="font-medium text-sm">Mass Alert Broadcast</span>
            </div>
            
            <p className="text-xs text-muted-foreground mb-3">
              Send push notification to all citizens within affected area.
            </p>

            <div className="flex gap-2">
              <Input
                placeholder="e.g., Heavy Rain Alert: Avoid Outer Ring Road"
                value={alertMessage}
                onChange={(e) => setAlertMessage(e.target.value)}
                className="flex-1 bg-secondary/50 text-sm"
              />
              <Button
                onClick={handleMassAlert}
                disabled={isSending}
                className="bg-warning hover:bg-warning/90 text-warning-foreground"
              >
                {isSending ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Send className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Quick Templates */}
            <div className="flex flex-wrap gap-1 mt-3">
              {[
                'Heavy Rain Alert',
                'Accident Ahead',
                'VIP Movement',
                'Road Closure',
              ].map((template) => (
                <button
                  key={template}
                  onClick={() => setAlertMessage(template + ': ')}
                  className="text-xs px-2 py-1 bg-muted rounded hover:bg-muted/80 transition-colors"
                >
                  {template}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Broadcasts */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="text-xs font-medium text-muted-foreground mb-2">Recent Broadcasts</div>
          <div className="space-y-2">
            {[
              { time: '10:32 AM', message: 'Traffic diversion on MG Road due to metro work', reach: '12.4K' },
              { time: '09:15 AM', message: 'Green Wave activated for Ambulance KA-02-EA-5678', reach: 'N/A' },
            ].map((broadcast, i) => (
              <div key={i} className="flex items-center gap-3 text-xs">
                <CheckCircle className="w-3 h-3 text-success" />
                <span className="text-muted-foreground">{broadcast.time}</span>
                <span className="flex-1 truncate">{broadcast.message}</span>
                {broadcast.reach !== 'N/A' && (
                  <span className="text-muted-foreground">{broadcast.reach} reached</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BroadcastControl;
