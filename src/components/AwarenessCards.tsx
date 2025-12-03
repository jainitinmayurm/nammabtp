import { Lightbulb, CloudRain, Shield, AlertTriangle, ChevronRight, Book } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AwarenessCardsProps {
  language: "en" | "kn";
}

const AwarenessCards = ({ language }: AwarenessCardsProps) => {
  const content = {
    en: {
      title: "Traffic Awareness",
      viewAll: "View All",
      tips: [
        {
          id: 1,
          icon: CloudRain,
          title: "Heavy Rain Alert",
          desc: "Expected rainfall in Hebbal, Yelahanka areas. Use fog lights and maintain safe distance.",
          type: "weather",
          time: "Today, 4 PM onwards",
        },
        {
          id: 2,
          icon: Shield,
          title: "Helmet Safety",
          desc: "ISI-marked helmets reduce head injury risk by 72%. Always wear one.",
          type: "safety",
          time: "Daily Tip",
        },
        {
          id: 3,
          icon: AlertTriangle,
          title: "Signal Jump Fine",
          desc: "Jumping red signal: ₹500 fine + 2 penalty points. Stay safe, follow signals.",
          type: "rule",
          time: "Know the Rule",
        },
      ],
      karmaTitle: "Your Karma Score",
      karmaPoints: "2,450",
      karmaLevel: "Vigilant Citizen",
      karmaDesc: "Earned from 23 verified reports",
      leaderboard: "View Leaderboard",
      knowledgeBank: "Knowledge Bank",
      browseRules: "Browse Traffic Rules & Fines",
    },
    kn: {
      title: "ಸಂಚಾರ ಜಾಗೃತಿ",
      viewAll: "ಎಲ್ಲಾ ನೋಡಿ",
      tips: [
        {
          id: 1,
          icon: CloudRain,
          title: "ಭಾರೀ ಮಳೆ ಎಚ್ಚರಿಕೆ",
          desc: "ಹೆಬ್ಬಾಳ, ಯಲಹಂಕ ಪ್ರದೇಶಗಳಲ್ಲಿ ಮಳೆ ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ. ಫಾಗ್ ಲೈಟ್ ಬಳಸಿ.",
          type: "weather",
          time: "ಇಂದು, ಸಂಜೆ 4 ರಿಂದ",
        },
        {
          id: 2,
          icon: Shield,
          title: "ಹೆಲ್ಮೆಟ್ ಸುರಕ್ಷತೆ",
          desc: "ISI ಗುರುತಿನ ಹೆಲ್ಮೆಟ್‌ಗಳು ತಲೆಯ ಗಾಯದ ಅಪಾಯವನ್ನು 72% ಕಡಿಮೆ ಮಾಡುತ್ತವೆ.",
          type: "safety",
          time: "ದೈನಿಕ ಸಲಹೆ",
        },
        {
          id: 3,
          icon: AlertTriangle,
          title: "ಸಿಗ್ನಲ್ ಜಂಪ್ ದಂಡ",
          desc: "ಕೆಂಪು ಸಿಗ್ನಲ್ ಜಿಗಿತ: ₹500 ದಂಡ + 2 ಪೆನಾಲ್ಟಿ ಪಾಯಿಂಟ್‌ಗಳು.",
          type: "rule",
          time: "ನಿಯಮ ತಿಳಿಯಿರಿ",
        },
      ],
      karmaTitle: "ನಿಮ್ಮ ಕರ್ಮ ಸ್ಕೋರ್",
      karmaPoints: "2,450",
      karmaLevel: "ಜಾಗೃತ ನಾಗರಿಕ",
      karmaDesc: "23 ಪರಿಶೀಲಿಸಿದ ವರದಿಗಳಿಂದ ಗಳಿಸಲಾಗಿದೆ",
      leaderboard: "ಲೀಡರ್‌ಬೋರ್ಡ್ ನೋಡಿ",
      knowledgeBank: "ಜ್ಞಾನ ಭಂಡಾರ",
      browseRules: "ಟ್ರಾಫಿಕ್ ನಿಯಮಗಳು ಮತ್ತು ದಂಡಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ",
    },
  };

  const t = content[language];

  const getTypeStyles = (type: string) => {
    switch (type) {
      case "weather":
        return "border-l-info bg-info/5";
      case "safety":
        return "border-l-success bg-success/5";
      case "rule":
        return "border-l-warning bg-warning/5";
      default:
        return "border-l-primary bg-primary/5";
    }
  };

  const getIconStyles = (type: string) => {
    switch (type) {
      case "weather":
        return "text-info bg-info/10";
      case "safety":
        return "text-success bg-success/10";
      case "rule":
        return "text-warning bg-warning/10";
      default:
        return "text-primary bg-primary/10";
    }
  };

  return (
    <div className="space-y-6">
      {/* Tips Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-primary" />
            {t.title}
          </h2>
          <Button variant="ghost" size="sm" className="text-primary">
            {t.viewAll}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid gap-3">
          {t.tips.map((tip, index) => (
            <Card
              key={tip.id}
              variant="cyber"
              className={cn(
                "border-l-4 animate-slide-in-right",
                getTypeStyles(tip.type)
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                    getIconStyles(tip.type)
                  )}>
                    <tip.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-sm">{tip.title}</h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {tip.time}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {tip.desc}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Karma Score Card */}
      <Card variant="gradient" className="overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                {t.karmaTitle}
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-bold text-gradient-primary font-mono">
                  {t.karmaPoints}
                </span>
                <span className="text-sm text-primary font-medium">pts</span>
              </div>
              <p className="text-sm font-medium text-foreground mt-1">
                {t.karmaLevel}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t.karmaDesc}
              </p>
            </div>
            <div className="relative">
              <div className="w-20 h-20 rounded-full border-4 border-primary/30 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
              </div>
              <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-success flex items-center justify-center">
                <span className="text-xs font-bold text-success-foreground">✓</span>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full mt-4">
            {t.leaderboard}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </CardContent>
      </Card>

      {/* Knowledge Bank */}
      <Card variant="cyber" className="group cursor-pointer hover:border-primary/40 transition-colors">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-info/20 flex items-center justify-center border border-primary/20">
              <Book className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{t.knowledgeBank}</h3>
              <p className="text-sm text-muted-foreground">{t.browseRules}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AwarenessCards;
