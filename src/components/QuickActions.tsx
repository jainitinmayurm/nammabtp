import { Camera, Truck, Phone, FileText, HelpCircle, Bell } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface QuickActionsProps {
  language: "en" | "kn";
}

const QuickActions = ({ language }: QuickActionsProps) => {
  const content = {
    en: {
      title: "Quick Actions",
      report: {
        title: "Report Violation",
        desc: "Snap & Submit",
      },
      towing: {
        title: "Find My Car",
        desc: "Towing Locator",
      },
      fines: {
        title: "Check Fines",
        desc: "Pending Challans",
      },
      helpline: {
        title: "Helpline",
        desc: "Traffic Police",
      },
      alerts: {
        title: "Alerts",
        desc: "City Updates",
      },
      quiz: {
        title: "Learn Signs",
        desc: "Traffic Quiz",
      },
    },
    kn: {
      title: "ತ್ವರಿತ ಕ್ರಮಗಳು",
      report: {
        title: "ವರದಿ ಮಾಡಿ",
        desc: "ಫೋಟೋ ಮತ್ತು ಸಲ್ಲಿಸಿ",
      },
      towing: {
        title: "ನನ್ನ ಕಾರು ಹುಡುಕಿ",
        desc: "ಟೋಯಿಂಗ್ ಲೊಕೇಟರ್",
      },
      fines: {
        title: "ದಂಡ ಪರಿಶೀಲಿಸಿ",
        desc: "ಬಾಕಿ ಚಲಾನ್‌ಗಳು",
      },
      helpline: {
        title: "ಸಹಾಯವಾಣಿ",
        desc: "ಟ್ರಾಫಿಕ್ ಪೊಲೀಸ್",
      },
      alerts: {
        title: "ಎಚ್ಚರಿಕೆಗಳು",
        desc: "ನಗರ ಅಪ್ಡೇಟ್‌ಗಳು",
      },
      quiz: {
        title: "ಚಿಹ್ನೆಗಳನ್ನು ಕಲಿಯಿರಿ",
        desc: "ಟ್ರಾಫಿಕ್ ಕ್ವಿಜ್",
      },
    },
  };

  const t = content[language];

  const actions = [
    {
      id: "report",
      icon: Camera,
      ...t.report,
      color: "primary",
      gradient: "from-primary/20 to-primary/5",
    },
    {
      id: "towing",
      icon: Truck,
      ...t.towing,
      color: "warning",
      gradient: "from-warning/20 to-warning/5",
    },
    {
      id: "fines",
      icon: FileText,
      ...t.fines,
      color: "info",
      gradient: "from-info/20 to-info/5",
    },
    {
      id: "helpline",
      icon: Phone,
      ...t.helpline,
      color: "success",
      gradient: "from-success/20 to-success/5",
    },
    {
      id: "alerts",
      icon: Bell,
      ...t.alerts,
      color: "accent",
      gradient: "from-accent/20 to-accent/5",
    },
    {
      id: "quiz",
      icon: HelpCircle,
      ...t.quiz,
      color: "muted",
      gradient: "from-muted/40 to-muted/10",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      primary: "text-primary border-primary/30 hover:border-primary/60",
      warning: "text-warning border-warning/30 hover:border-warning/60",
      info: "text-info border-info/30 hover:border-info/60",
      success: "text-success border-success/30 hover:border-success/60",
      accent: "text-accent border-accent/30 hover:border-accent/60",
      muted: "text-muted-foreground border-border hover:border-primary/40",
    };
    return colors[color] || colors.primary;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold px-1">{t.title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {actions.map((action, index) => (
          <Card
            key={action.id}
            variant="cyber"
            className={cn(
              "group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg",
              "animate-fade-in"
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <button className="w-full p-4 text-left">
              <div className={cn(
                "relative flex flex-col items-center sm:items-start gap-3",
              )}>
                {/* Icon Container */}
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  "bg-gradient-to-br transition-transform duration-300 group-hover:scale-110",
                  action.gradient,
                  "border",
                  getColorClasses(action.color).split(" ").slice(1).join(" ")
                )}>
                  <action.icon className={cn(
                    "w-5 h-5",
                    getColorClasses(action.color).split(" ")[0]
                  )} />
                </div>

                {/* Text */}
                <div className="text-center sm:text-left">
                  <p className="font-semibold text-sm text-foreground">
                    {action.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {action.desc}
                  </p>
                </div>
              </div>
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
