import { useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import InteractiveMap from "@/components/InteractiveMap";
import HomeQuickActions from "@/components/HomeQuickActions";
import PublicEyeReport from "@/components/PublicEyeReport";
import AwarenessHub from "@/components/AwarenessHub";
import CommunityView from "@/components/CommunityView";
import { toast } from "sonner";

type TabType = "home" | "report" | "learn" | "community";

const Index = () => {
  const [language, setLanguage] = useState<"en" | "kn">("en");
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [userKarma, setUserKarma] = useState(850);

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
        <main className="relative pb-24">
          <InteractiveMap language={language} />
          <HomeQuickActions language={language} onSOSClick={handleSOSClick} />
        </main>
      )}

      {/* Report View */}
      {activeTab === "report" && (
        <main className="pb-24">
          <PublicEyeReport language={language} onSubmit={handleReportSubmit} />
        </main>
      )}

      {/* Learn View */}
      {activeTab === "learn" && (
        <main className="pb-24">
          <AwarenessHub language={language} onKarmaEarned={handleKarmaEarned} />
        </main>
      )}

      {/* Community View */}
      {activeTab === "community" && (
        <main className="pb-24">
          <CommunityView language={language} userKarma={userKarma} />
        </main>
      )}

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        language={language}
      />
    </div>
  );
};

export default Index;
