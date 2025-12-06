import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import CityMap from "@/components/CityMap";
import HomeQuickActions from "@/components/HomeQuickActions";
import DailyTips from "@/components/DailyTips";
import PublicEyeReport from "@/components/PublicEyeReport";
import AwarenessHub from "@/components/AwarenessHub";
import CommunityView from "@/components/CommunityView";
import { toast } from "sonner";

type TabType = "home" | "report" | "learn" | "community";

const Index = () => {
  const [language, setLanguage] = useState<"en" | "kn">("en");
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [userKarma, setUserKarma] = useState(0);

  const handleSOSClick = () => {
    toast.error("🚨 EMERGENCY", {
      description: "Live Location shared with Control Room!",
      duration: 5000,
    });
  };

  const handleReportSubmit = () => {
    setUserKarma((prev) => prev + 50);
  };

  const handleKarmaEarned = (points: number) => {
    setUserKarma((prev) => prev + points);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header language={language} onLanguageChange={setLanguage} />

      {/* Home View */}
      {activeTab === "home" && (
        <main className="container py-4 pb-32 space-y-4">
          <CityMap language={language} />
          <DailyTips language={language} />
          <HomeQuickActions language={language} onSOSClick={handleSOSClick} />
        </main>
      )}

      {/* Report View */}
      {activeTab === "report" && (
        <PublicEyeReport language={language} onSubmit={handleReportSubmit} />
      )}

      {/* Learn View */}
      {activeTab === "learn" && (
        <AwarenessHub language={language} onKarmaEarned={handleKarmaEarned} />
      )}

      {/* Community View */}
      {activeTab === "community" && (
        <CommunityView language={language} userKarma={userKarma} />
      )}

      {/* Footer with Personnel Login */}
      <footer className="fixed bottom-20 left-0 right-0 text-center pb-2 z-10">
        <a
          href="/astram-login"
          className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors"
        >
          Personnel Login
        </a>
      </footer>

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        language={language}
      />
    </div>
  );
};

export default Index;
