import { useState } from "react";
import { Camera, MapPin, Check, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface PublicEyeReportProps {
  language: "en" | "kn";
  onSubmit: () => void;
}

const PublicEyeReport = ({ language, onSubmit }: PublicEyeReportProps) => {
  const [photoTaken, setPhotoTaken] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [expandedSection, setExpandedSection] = useState<string | null>("violations");
  const [submitted, setSubmitted] = useState(false);

  const content = {
    en: {
      title: "Public Eye Report",
      subtitle: "Report traffic violations and civic issues",
      takePhoto: "Take Photo",
      photoTaken: "Photo Captured",
      detectedLocation: "Detected Location",
      location: "12.97, 77.59 (MG Road)",
      selectCategory: "Select Category",
      violations: "Traffic Violations",
      noHelmet: "No Helmet",
      wrongSide: "Wrong Side Driving",
      signalJump: "Signal Jump",
      autoRickshaw: "Auto-Rickshaw Issues",
      refusingRide: "Refusing Ride",
      faultyMeter: "Faulty Meter",
      civic: "Civic Issues",
      pothole: "Pothole",
      streetLightOff: "Street Light Off",
      submit: "Submit Report",
      successTitle: "Report Submitted!",
      successMsg: "You earned 50 Karma Points",
      selectAtLeast: "Please select at least one category",
    },
    kn: {
      title: "ಪಬ್ಲಿಕ್ ಐ ವರದಿ",
      subtitle: "ಸಂಚಾರ ಉಲ್ಲಂಘನೆ ಮತ್ತು ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ",
      takePhoto: "ಫೋಟೋ ತೆಗೆಯಿರಿ",
      photoTaken: "ಫೋಟೋ ಸೆರೆಹಿಡಿಯಲಾಗಿದೆ",
      detectedLocation: "ಪತ್ತೆಯಾದ ಸ್ಥಳ",
      location: "12.97, 77.59 (MG ರಸ್ತೆ)",
      selectCategory: "ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ",
      violations: "ಸಂಚಾರ ಉಲ್ಲಂಘನೆಗಳು",
      noHelmet: "ಹೆಲ್ಮೆಟ್ ಇಲ್ಲ",
      wrongSide: "ತಪ್ಪು ಕಡೆ ಚಾಲನೆ",
      signalJump: "ಸಿಗ್ನಲ್ ಜಂಪ್",
      autoRickshaw: "ಆಟೋ-ರಿಕ್ಷಾ ಸಮಸ್ಯೆಗಳು",
      refusingRide: "ಪ್ರಯಾಣ ನಿರಾಕರಣೆ",
      faultyMeter: "ದೋಷಪೂರಿತ ಮೀಟರ್",
      civic: "ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು",
      pothole: "ಗುಂಡಿ",
      streetLightOff: "ಬೀದಿ ದೀಪ ಆಫ್",
      submit: "ವರದಿ ಸಲ್ಲಿಸಿ",
      successTitle: "ವರದಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!",
      successMsg: "ನೀವು 50 ಕರ್ಮ ಪಾಯಿಂಟ್‌ಗಳನ್ನು ಗಳಿಸಿದ್ದೀರಿ",
      selectAtLeast: "ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಒಂದು ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    },
  };

  const t = content[language];

  const categories = {
    violations: {
      label: t.violations,
      items: [
        { id: "no-helmet", label: t.noHelmet },
        { id: "wrong-side", label: t.wrongSide },
        { id: "signal-jump", label: t.signalJump },
      ],
    },
    autoRickshaw: {
      label: t.autoRickshaw,
      items: [
        { id: "refusing-ride", label: t.refusingRide },
        { id: "faulty-meter", label: t.faultyMeter },
      ],
    },
    civic: {
      label: t.civic,
      items: [
        { id: "pothole", label: t.pothole },
        { id: "street-light", label: t.streetLightOff },
      ],
    },
  };

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (selectedCategories.length === 0) {
      toast.error(t.selectAtLeast);
      return;
    }

    setSubmitted(true);
    
    setTimeout(() => {
      onSubmit();
      toast.success(t.successTitle, {
        description: t.successMsg,
      });
      
      // Reset form after showing success
      setTimeout(() => {
        setSubmitted(false);
        setPhotoTaken(false);
        setSelectedCategories([]);
      }, 2000);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="container py-6">
        <Card variant="gradient" className="overflow-hidden">
          <CardContent className="p-8 flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mb-4 animate-scale-in">
              <Check className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-xl font-bold text-center">{t.successTitle}</h2>
            <p className="text-primary text-lg font-semibold mt-2">{t.successMsg}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-6 space-y-6 pb-24">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">{t.title}</h1>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>

      {/* Camera Section */}
      <Card variant="cyber" className="overflow-hidden">
        <CardContent className="p-0">
          <button
            onClick={() => setPhotoTaken(true)}
            className={cn(
              "w-full h-48 flex flex-col items-center justify-center gap-3 transition-all",
              photoTaken ? "bg-success/10" : "bg-secondary/30 hover:bg-secondary/50"
            )}
          >
            {photoTaken ? (
              <>
                <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center">
                  <Check className="w-8 h-8 text-success" />
                </div>
                <span className="text-success font-semibold">{t.photoTaken}</span>
              </>
            ) : (
              <>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-primary" />
                </div>
                <span className="text-muted-foreground">{t.takePhoto}</span>
              </>
            )}
          </button>
        </CardContent>
      </Card>

      {/* Location */}
      <Card variant="cyber">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{t.detectedLocation}</p>
              <p className="font-semibold">{t.location}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Selection */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">{t.selectCategory}</h2>
        
        {Object.entries(categories).map(([key, category]) => (
          <Card key={key} variant="cyber" className="overflow-hidden">
            <button
              onClick={() => setExpandedSection(expandedSection === key ? null : key)}
              className="w-full p-4 flex items-center justify-between"
            >
              <span className="font-medium">{category.label}</span>
              {expandedSection === key ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>
            {expandedSection === key && (
              <div className="px-4 pb-4 space-y-3 border-t border-border/50 pt-3">
                {category.items.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <Checkbox
                      checked={selectedCategories.includes(item.id)}
                      onCheckedChange={() => toggleCategory(item.id)}
                    />
                    <span className="text-sm">{item.label}</span>
                  </label>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        className="w-full"
        size="lg"
        disabled={!photoTaken || selectedCategories.length === 0}
      >
        {t.submit}
      </Button>
    </div>
  );
};

export default PublicEyeReport;
