import { useState } from "react";
import { Trophy, User, MapPin, Phone, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface CommunityViewProps {
  language: "en" | "kn";
  userKarma: number;
}

const CommunityView = ({ language, userKarma }: CommunityViewProps) => {
  const [volunteerName, setVolunteerName] = useState("");
  const [volunteerPhone, setVolunteerPhone] = useState("");
  const [selectedJunction, setSelectedJunction] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const content = {
    en: {
      title: "Traffic Cop for a Day",
      subtitle: "Join the community and make a difference",
      leaderboard: "Top Samaritans",
      yourRank: "Your Rank",
      volunteerTitle: "Become a Volunteer",
      volunteerDesc: "Help manage traffic at busy junctions",
      name: "Full Name",
      phone: "Phone Number",
      junction: "Preferred Junction",
      selectJunction: "Select a junction",
      register: "Register as Volunteer",
      successMsg: "Thank you! BTP Indiranagar Station will contact you shortly.",
      junctions: ["Silk Board", "Sony World Signal", "Trinity Circle", "Marathahalli", "KR Puram"],
      leaders: [
        { name: "Rahul D.", points: 1200 },
        { name: "Priya S.", points: 1150 },
        { name: "Karthik M.", points: 980 },
        { name: "Sneha R.", points: 920 },
        { name: "Arun K.", points: 890 },
      ],
    },
    kn: {
      title: "ಒಂದು ದಿನ ಟ್ರಾಫಿಕ್ ಪೊಲೀಸ್",
      subtitle: "ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ ಬದಲಾವಣೆ ತನ್ನಿ",
      leaderboard: "ಟಾಪ್ ಸಮಾರಿಟನ್ಸ್",
      yourRank: "ನಿಮ್ಮ ಶ್ರೇಣಿ",
      volunteerTitle: "ಸ್ವಯಂಸೇವಕರಾಗಿ",
      volunteerDesc: "ಜನನಿಬಿಡ ಜಂಕ್ಷನ್‌ಗಳಲ್ಲಿ ಸಂಚಾರ ನಿರ್ವಹಿಸಲು ಸಹಾಯ ಮಾಡಿ",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
      junction: "ಆದ್ಯತೆಯ ಜಂಕ್ಷನ್",
      selectJunction: "ಜಂಕ್ಷನ್ ಆಯ್ಕೆಮಾಡಿ",
      register: "ಸ್ವಯಂಸೇವಕರಾಗಿ ನೋಂದಣಿ",
      successMsg: "ಧನ್ಯವಾದಗಳು! BTP ಇಂದಿರಾನಗರ ಸ್ಟೇಷನ್ ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.",
      junctions: ["ಸಿಲ್ಕ್ ಬೋರ್ಡ್", "ಸೋನಿ ವರ್ಲ್ಡ್ ಸಿಗ್ನಲ್", "ಟ್ರಿನಿಟಿ ಸರ್ಕಲ್", "ಮಾರತಹಳ್ಳಿ", "KR ಪುರಂ"],
      leaders: [
        { name: "ರಾಹುಲ್ D.", points: 1200 },
        { name: "ಪ್ರಿಯಾ S.", points: 1150 },
        { name: "ಕಾರ್ತಿಕ್ M.", points: 980 },
        { name: "ಸ್ನೇಹ R.", points: 920 },
        { name: "ಅರುಣ್ K.", points: 890 },
      ],
    },
  };

  const t = content[language];

  // Calculate user rank based on karma
  const userRank = t.leaders.filter((l) => l.points > userKarma).length + 1;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerName || !volunteerPhone || !selectedJunction) {
      toast.error("Please fill all fields");
      return;
    }
    
    setSubmitted(true);
    toast.success(t.successMsg);
  };

  return (
    <div className="container py-6 space-y-6 pb-24">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold">{t.title}</h1>
        <p className="text-muted-foreground">{t.subtitle}</p>
      </div>

      {/* Leaderboard */}
      <Card variant="gradient" className="overflow-hidden">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            {t.leaderboard}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {t.leaders.map((leader, index) => (
            <div
              key={index}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg",
                index === 0
                  ? "bg-warning/10 border border-warning/30"
                  : index === 1
                  ? "bg-muted/30 border border-border"
                  : index === 2
                  ? "bg-orange-500/10 border border-orange-500/30"
                  : "bg-secondary/30"
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm",
                  index === 0
                    ? "bg-warning text-warning-foreground"
                    : index === 1
                    ? "bg-muted-foreground/50 text-foreground"
                    : index === 2
                    ? "bg-orange-500 text-white"
                    : "bg-secondary text-muted-foreground"
                )}
              >
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{leader.name}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{leader.points}</p>
                <p className="text-xs text-muted-foreground">pts</p>
              </div>
            </div>
          ))}

          {/* User Rank */}
          <div className="pt-3 border-t border-border">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 border border-primary/30">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{t.yourRank}</p>
                <p className="font-bold text-lg">#{userRank > 45 ? 45 : userRank}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{userKarma}</p>
                <p className="text-xs text-muted-foreground">pts</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Volunteer Form */}
      <Card variant="cyber">
        <CardHeader>
          <CardTitle>{t.volunteerTitle}</CardTitle>
          <p className="text-sm text-muted-foreground">{t.volunteerDesc}</p>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="flex flex-col items-center py-6">
              <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
                <Check className="w-8 h-8 text-success" />
              </div>
              <p className="text-center text-success font-medium">{t.successMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{t.name}</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="name"
                    value={volunteerName}
                    onChange={(e) => setVolunteerName(e.target.value)}
                    className="pl-10"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">{t.phone}</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    value={volunteerPhone}
                    onChange={(e) => setVolunteerPhone(e.target.value)}
                    className="pl-10"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.junction}</Label>
                <Select value={selectedJunction} onValueChange={setSelectedJunction}>
                  <SelectTrigger>
                    <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder={t.selectJunction} />
                  </SelectTrigger>
                  <SelectContent className="bg-background border-border">
                    {t.junctions.map((junction, index) => (
                      <SelectItem key={index} value={junction}>
                        {junction}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full">
                {t.register}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityView;
