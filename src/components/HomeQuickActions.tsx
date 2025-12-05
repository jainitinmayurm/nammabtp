import { useState } from "react";
import { FileText, Truck, Phone, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface HomeQuickActionsProps {
  language: "en" | "kn";
  onSOSClick: () => void;
}

const HomeQuickActions = ({ language, onSOSClick }: HomeQuickActionsProps) => {
  const [fineModalOpen, setFineModalOpen] = useState(false);
  const [towingModalOpen, setTowingModalOpen] = useState(false);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [fineResult, setFineResult] = useState<string | null>(null);
  const [towingResult, setTowingResult] = useState<string | null>(null);

  const content = {
    en: {
      fineChecker: "Fine Checker",
      fineDesc: "Check Pending Challans",
      towingSearch: "Towing Search",
      towingDesc: "Find Your Vehicle",
      sos: "SOS",
      sosDesc: "Emergency Help",
      enterVehicle: "Enter Vehicle Number",
      placeholder: "KA-01-AB-1234",
      search: "Search",
      fineResultText: "Pending Fines: ₹1,500 (Signal Jump, Hebbal)",
      towingResultText: "Vehicle found at Madivala Police Yard",
      noResult: "Please enter a valid vehicle number",
    },
    kn: {
      fineChecker: "ದಂಡ ಪರಿಶೀಲನೆ",
      fineDesc: "ಬಾಕಿ ಚಲಾನ್‌ಗಳು",
      towingSearch: "ಟೋಯಿಂಗ್ ಹುಡುಕಾಟ",
      towingDesc: "ನಿಮ್ಮ ವಾಹನ ಹುಡುಕಿ",
      sos: "SOS",
      sosDesc: "ತುರ್ತು ಸಹಾಯ",
      enterVehicle: "ವಾಹನ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
      placeholder: "KA-01-AB-1234",
      search: "ಹುಡುಕಿ",
      fineResultText: "ಬಾಕಿ ದಂಡ: ₹1,500 (ಸಿಗ್ನಲ್ ಜಂಪ್, ಹೆಬ್ಬಾಳ)",
      towingResultText: "ವಾಹನ ಮಾದಿವಾಳ ಪೊಲೀಸ್ ಯಾರ್ಡ್‌ನಲ್ಲಿ ಕಂಡುಬಂದಿದೆ",
      noResult: "ದಯವಿಟ್ಟು ಮಾನ್ಯ ವಾಹನ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
    },
  };

  const t = content[language];

  const handleFineSearch = () => {
    if (vehicleNumber.trim()) {
      setFineResult(t.fineResultText);
    } else {
      setFineResult(t.noResult);
    }
  };

  const handleTowingSearch = () => {
    if (vehicleNumber.includes("KA")) {
      setTowingResult(t.towingResultText);
    } else {
      setTowingResult(t.noResult);
    }
  };

  const actions = [
    {
      id: "fine",
      icon: FileText,
      title: t.fineChecker,
      desc: t.fineDesc,
      color: "info",
      onClick: () => {
        setFineResult(null);
        setVehicleNumber("");
        setFineModalOpen(true);
      },
    },
    {
      id: "towing",
      icon: Truck,
      title: t.towingSearch,
      desc: t.towingDesc,
      color: "warning",
      onClick: () => {
        setTowingResult(null);
        setVehicleNumber("");
        setTowingModalOpen(true);
      },
    },
    {
      id: "sos",
      icon: Phone,
      title: t.sos,
      desc: t.sosDesc,
      color: "destructive",
      onClick: onSOSClick,
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      info: "text-info border-info/30 bg-info/10",
      warning: "text-warning border-warning/30 bg-warning/10",
      destructive: "text-destructive border-destructive/30 bg-destructive/10",
    };
    return colors[color] || colors.info;
  };

  return (
    <>
      <div className="absolute bottom-20 left-3 right-3 z-[1000]">
        <div className="grid grid-cols-3 gap-2">
          {actions.map((action) => (
            <Card
              key={action.id}
              variant="cyber"
              className="cursor-pointer hover:scale-[1.02] transition-transform bg-background/95 backdrop-blur"
              onClick={action.onClick}
            >
              <div className="p-3 flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center border",
                    getColorClasses(action.color)
                  )}
                >
                  <action.icon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold">{action.title}</p>
                  <p className="text-[10px] text-muted-foreground">{action.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Fine Checker Modal */}
      <Dialog open={fineModalOpen} onOpenChange={setFineModalOpen}>
        <DialogContent className="bg-background border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-info" />
              {t.fineChecker}
            </DialogTitle>
            <DialogDescription>{t.enterVehicle}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder={t.placeholder}
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
              className="uppercase"
            />
            <Button onClick={handleFineSearch} className="w-full">
              <Search className="w-4 h-4 mr-2" />
              {t.search}
            </Button>
            {fineResult && (
              <div className="p-3 rounded-lg bg-info/10 border border-info/30">
                <p className="text-sm text-info">{fineResult}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Towing Search Modal */}
      <Dialog open={towingModalOpen} onOpenChange={setTowingModalOpen}>
        <DialogContent className="bg-background border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-warning" />
              {t.towingSearch}
            </DialogTitle>
            <DialogDescription>{t.enterVehicle}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder={t.placeholder}
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
              className="uppercase"
            />
            <Button onClick={handleTowingSearch} className="w-full" variant="outline">
              <Search className="w-4 h-4 mr-2" />
              {t.search}
            </Button>
            {towingResult && (
              <div className="p-3 rounded-lg bg-warning/10 border border-warning/30">
                <p className="text-sm text-warning">{towingResult}</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default HomeQuickActions;
