import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, MapPin, Clock, Check, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface Report {
  id: string;
  type: string;
  location: string;
  time: string;
  imageUrl: string;
  status: 'pending' | 'approved' | 'rejected';
}

const mockReports: Report[] = [
  {
    id: '1',
    type: 'No Helmet',
    location: 'Silk Board Junction',
    time: '2 mins ago',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop',
    status: 'pending',
  },
  {
    id: '2',
    type: 'Signal Jump',
    location: 'Marathahalli Bridge',
    time: '5 mins ago',
    imageUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=200&h=150&fit=crop',
    status: 'pending',
  },
  {
    id: '3',
    type: 'Wrong Side',
    location: 'Koramangala 4th Block',
    time: '8 mins ago',
    imageUrl: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=200&h=150&fit=crop',
    status: 'pending',
  },
  {
    id: '4',
    type: 'Pothole',
    location: 'HSR Layout 27th Main',
    time: '12 mins ago',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=200&h=150&fit=crop',
    status: 'pending',
  },
];

const PublicEyeFeed = () => {
  const { toast } = useToast();
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleApprove = (id: string) => {
    setReports(prev => prev.map(r => 
      r.id === id ? { ...r, status: 'approved' as const } : r
    ));
    
    toast({
      title: "Report Approved ✓",
      description: "+50 Karma awarded to citizen. Pinned to Public Map.",
    });

    // Remove after animation
    setTimeout(() => {
      setReports(prev => prev.filter(r => r.id !== id));
    }, 500);
  };

  const handleReject = (id: string) => {
    setReports(prev => prev.map(r => 
      r.id === id ? { ...r, status: 'rejected' as const } : r
    ));
    
    toast({
      title: "Report Rejected",
      description: "Evidence unclear notification sent to citizen.",
      variant: "destructive",
    });

    // Remove after animation
    setTimeout(() => {
      setReports(prev => prev.filter(r => r.id !== id));
    }, 500);
  };

  const pendingCount = reports.filter(r => r.status === 'pending').length;

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden h-full">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full bg-secondary/50 px-4 py-2 border-b border-border flex items-center justify-between hover:bg-secondary/70 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-info" />
          <span className="font-semibold text-sm">Citizen Reports</span>
          {pendingCount > 0 && (
            <span className="bg-warning/20 text-warning text-xs px-2 py-0.5 rounded-full">
              {pendingCount} Pending
            </span>
          )}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>

      {/* Reports List */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 space-y-3 max-h-[400px] overflow-y-auto">
              <AnimatePresence>
                {reports.map((report) => (
                  <motion.div
                    key={report.id}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ 
                      opacity: report.status === 'pending' ? 1 : 0.5,
                      y: 0,
                      scale: report.status === 'pending' ? 1 : 0.95,
                    }}
                    exit={{ opacity: 0, x: report.status === 'approved' ? 100 : -100 }}
                    className={`bg-secondary/30 rounded-lg overflow-hidden border ${
                      report.status === 'approved' ? 'border-success/50' :
                      report.status === 'rejected' ? 'border-destructive/50' :
                      'border-border'
                    }`}
                  >
                    {/* Report Image */}
                    <div className="relative h-24 bg-muted">
                      <img
                        src={report.imageUrl}
                        alt={report.type}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-destructive/90 text-destructive-foreground text-xs px-2 py-0.5 rounded">
                        {report.type}
                      </div>
                    </div>

                    {/* Report Details */}
                    <div className="p-3">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{report.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                        <Clock className="w-3 h-3" />
                        <span>{report.time}</span>
                      </div>

                      {/* Action Buttons */}
                      {report.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="flex-1 bg-success hover:bg-success/90 text-success-foreground h-8"
                            onClick={() => handleApprove(report.id)}
                          >
                            <Check className="w-3 h-3 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="flex-1 h-8"
                            onClick={() => handleReject(report.id)}
                          >
                            <X className="w-3 h-3 mr-1" />
                            Reject
                          </Button>
                        </div>
                      )}

                      {report.status !== 'pending' && (
                        <div className={`text-center text-xs font-medium py-1 rounded ${
                          report.status === 'approved' 
                            ? 'bg-success/20 text-success' 
                            : 'bg-destructive/20 text-destructive'
                        }`}>
                          {report.status === 'approved' ? '✓ Verified & Pinned' : '✗ Rejected'}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {reports.length === 0 && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  <Eye className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  All reports processed!
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PublicEyeFeed;
