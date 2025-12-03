import { Phone, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SOSButtonProps {
  language: "en" | "kn";
}

const SOSButton = ({ language }: SOSButtonProps) => {
  const content = {
    en: {
      sos: "SOS",
      emergency: "EMERGENCY",
      tapForHelp: "Tap for immediate help",
    },
    kn: {
      sos: "SOS",
      emergency: "ತುರ್ತು",
      tapForHelp: "ತಕ್ಷಣದ ಸಹಾಯಕ್ಕಾಗಿ ಟ್ಯಾಪ್ ಮಾಡಿ",
    },
  };

  const t = content[language];

  const handleSOS = () => {
    // In a real app, this would trigger emergency protocols
    console.log("SOS activated - sharing location with emergency services");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="relative">
        {/* Pulse Rings */}
        <div className="absolute inset-0 rounded-full bg-destructive/30 pulse-ring" />
        <div className="absolute inset-0 rounded-full bg-destructive/20 pulse-ring" style={{ animationDelay: "0.5s" }} />
        
        {/* Main Button */}
        <Button
          onClick={handleSOS}
          variant="sos"
          size="icon-lg"
          className={cn(
            "relative rounded-full w-16 h-16 sm:w-20 sm:h-20",
            "flex flex-col items-center justify-center gap-0.5",
            "shadow-2xl shadow-destructive/40"
          )}
        >
          <AlertTriangle className="w-6 h-6 sm:w-7 sm:h-7" />
          <span className="text-xs font-bold tracking-wider">{t.sos}</span>
        </Button>
      </div>
    </div>
  );
};

export default SOSButton;
