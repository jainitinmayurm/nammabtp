import { useState } from "react";
import Header from "@/components/Header";
import LiveMap from "@/components/LiveMap";
import QuickActions from "@/components/QuickActions";
import SOSButton from "@/components/SOSButton";
import AwarenessCards from "@/components/AwarenessCards";

const Index = () => {
  const [language, setLanguage] = useState<"en" | "kn">("en");

  return (
    <div className="min-h-screen bg-background">
      <Header language={language} onLanguageChange={setLanguage} />
      
      <main className="container pb-24 pt-6 space-y-8">
        {/* Live Map Section */}
        <section className="animate-fade-in">
          <LiveMap language={language} />
        </section>

        {/* Quick Actions */}
        <section className="animate-fade-in" style={{ animationDelay: "100ms" }}>
          <QuickActions language={language} />
        </section>

        {/* Awareness & Gamification */}
        <section className="animate-fade-in" style={{ animationDelay: "200ms" }}>
          <AwarenessCards language={language} />
        </section>
      </main>

      {/* Floating SOS Button */}
      <SOSButton language={language} />
    </div>
  );
};

export default Index;
