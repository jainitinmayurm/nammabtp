import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Fingerprint, ScanFace, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const AstramLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [badgeId, setBadgeId] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (badgeId !== 'BTP-ADMIN') {
      setError('Invalid Badge ID. Access Denied.');
      return;
    }

    setError('');
    setIsScanning(true);
    setScanProgress(0);

    // Simulate biometric scanning
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    setTimeout(() => {
      setScanComplete(true);
      setTimeout(() => {
        toast({
          title: "Access Granted",
          description: "Welcome to ASTraM Command Center",
        });
        navigate('/astram-dashboard');
      }, 500);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Digital Twin Wireframe Background */}
      <div className="absolute inset-0 cyber-grid opacity-30" />
      
      {/* Animated grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Animated connection lines representing Bangalore roads */}
        <motion.path
          d="M 100 200 Q 200 100 400 150 T 700 200"
          stroke="hsl(var(--primary))"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
        />
        <motion.path
          d="M 50 400 Q 300 350 500 400 T 900 380"
          stroke="hsl(var(--warning))"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 4, delay: 1, repeat: Infinity, repeatType: "loop" }}
        />
        <motion.path
          d="M 200 500 Q 400 450 600 520 T 1000 480"
          stroke="hsl(var(--accent))"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 3.5, delay: 0.5, repeat: Infinity, repeatType: "loop" }}
        />
        
        {/* Junction dots */}
        {[
          { cx: 200, cy: 150 },
          { cx: 400, cy: 200 },
          { cx: 500, cy: 400 },
          { cx: 700, cy: 300 },
          { cx: 300, cy: 500 },
        ].map((dot, i) => (
          <motion.circle
            key={i}
            cx={dot.cx}
            cy={dot.cy}
            r="4"
            fill="hsl(var(--primary))"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0.7] }}
            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
          />
        ))}
      </svg>

      {/* Main Login Card */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-card/90 backdrop-blur-xl border border-border rounded-2xl p-8 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-warning/20 rounded-2xl flex items-center justify-center border border-primary/30"
              >
                <Shield className="w-10 h-10 text-primary" />
              </motion.div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                ASTraM Command Center
              </h1>
              <p className="text-muted-foreground text-sm">
                Advanced Street Traffic Management
              </p>
              <p className="text-xs text-warning mt-1">
                Authorized Personnel Only
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isScanning ? (
                <motion.div
                  key="input"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Badge ID Input */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Badge ID
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter Badge ID (e.g., BTP-ADMIN)"
                      value={badgeId}
                      onChange={(e) => setBadgeId(e.target.value.toUpperCase())}
                      className="bg-secondary/50 border-border font-mono text-center text-lg tracking-wider"
                    />
                  </div>

                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-destructive text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </motion.div>
                  )}

                  {/* Login Button */}
                  <Button
                    onClick={handleLogin}
                    className="w-full bg-gradient-to-r from-primary to-info text-primary-foreground hover:opacity-90 transition-opacity"
                    size="lg"
                  >
                    <Fingerprint className="w-5 h-5 mr-2" />
                    Initiate Biometric Verification
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    This system is monitored. Unauthorized access attempts will be logged.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8"
                >
                  {/* Scanning Animation */}
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    {/* Outer ring */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/30"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    
                    {/* Middle ring */}
                    <motion.div
                      className="absolute inset-2 rounded-full border-2 border-primary/50"
                      animate={{ scale: [1, 1.1, 1], opacity: [0.7, 0.3, 0.7] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    
                    {/* Inner circle with icon */}
                    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/20 to-info/20 flex items-center justify-center border border-primary/50">
                      {scanComplete ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          <CheckCircle className="w-12 h-12 text-success" />
                        </motion.div>
                      ) : (
                        <motion.div
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <ScanFace className="w-12 h-12 text-primary" />
                        </motion.div>
                      )}
                    </div>

                    {/* Scan line */}
                    {!scanComplete && (
                      <motion.div
                        className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent"
                        animate={{ top: ['20%', '80%', '20%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      />
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {scanComplete ? 'Verification Complete' : 'Scanning Face ID...'}
                  </h3>
                  
                  {/* Progress bar */}
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-2">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-info"
                      initial={{ width: 0 }}
                      animate={{ width: `${scanProgress}%` }}
                      transition={{ duration: 0.1 }}
                    />
                  </div>
                  
                  <p className="text-sm text-muted-foreground">
                    {scanComplete ? 'Redirecting to Command Center...' : `${scanProgress}% Complete`}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Back link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-6"
          >
            <button
              onClick={() => navigate('/')}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              ← Back to Public Mode
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AstramLogin;
