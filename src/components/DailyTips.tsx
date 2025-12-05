import { CloudRain, Construction, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface DailyTipsProps {
  language: "en" | "kn";
}

const DailyTips = ({ language }: DailyTipsProps) => {
  const content = {
    en: {
      title: "Daily Tips",
      tips: [
        {
          id: 1,
          icon: CloudRain,
          title: "Heavy Rain in Hebbal?",
          desc: "Use Fog Lights and maintain safe distance.",
        },
        {
          id: 2,
          icon: Construction,
          title: "Junction Blocked at Tin Factory",
          desc: "Take Outer Ring Road instead.",
        },
        {
          id: 3,
          icon: Lightbulb,
          title: "Night Driving Tip",
          desc: "Dim your high beam when vehicles approach.",
        },
      ],
    },
    kn: {
      title: "ದೈನಿಕ ಸಲಹೆಗಳು",
      tips: [
        {
          id: 1,
          icon: CloudRain,
          title: "ಹೆಬ್ಬಾಳದಲ್ಲಿ ಭಾರಿ ಮಳೆ?",
          desc: "ಫಾಗ್ ಲೈಟ್ ಬಳಸಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಅಂತರ ಕಾಪಾಡಿ.",
        },
        {
          id: 2,
          icon: Construction,
          title: "ಟಿನ್ ಫ್ಯಾಕ್ಟರಿ ಜಂಕ್ಷನ್ ತಡೆ",
          desc: "ಬದಲಿಗೆ ಔಟರ್ ರಿಂಗ್ ರೋಡ್ ತೆಗೆದುಕೊಳ್ಳಿ.",
        },
        {
          id: 3,
          icon: Lightbulb,
          title: "ರಾತ್ರಿ ಚಾಲನೆ ಸಲಹೆ",
          desc: "ವಾಹನಗಳು ಬಂದಾಗ ಹೈ ಬೀಮ್ ಮಂದಗೊಳಿಸಿ.",
        },
      ],
    },
  };

  const t = content[language];

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground px-1">{t.title}</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {t.tips.map((tip) => (
          <Card
            key={tip.id}
            variant="cyber"
            className="shrink-0 w-[260px]"
          >
            <CardContent className="p-4">
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <tip.icon className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{tip.title}</h3>
              <p className="text-xs text-muted-foreground">{tip.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DailyTips;
