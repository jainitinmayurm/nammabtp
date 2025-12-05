import { Home, Camera, BookOpen, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type TabType = "home" | "report" | "learn" | "community";

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  language: "en" | "kn";
}

const BottomNav = ({ activeTab, onTabChange, language }: BottomNavProps) => {
  const content = {
    en: {
      home: "Home",
      report: "Report",
      learn: "Learn",
      community: "Community",
    },
    kn: {
      home: "ಹೋಮ್",
      report: "ವರದಿ",
      learn: "ಕಲಿಯಿರಿ",
      community: "ಸಮುದಾಯ",
    },
  };

  const t = content[language];

  const tabs = [
    { id: "home" as TabType, icon: Home, label: t.home },
    { id: "report" as TabType, icon: Camera, label: t.report },
    { id: "learn" as TabType, icon: BookOpen, label: t.learn },
    { id: "community" as TabType, icon: Users, label: t.community },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-t border-border/50">
      <div className="container">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200",
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <tab.icon className={cn("w-5 h-5", isActive && "text-primary")} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
