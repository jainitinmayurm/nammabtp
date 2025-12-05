import { useState } from "react";
import { Lightbulb, Book, HelpCircle, CloudRain, Construction, Search, Check, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AwarenessHubProps {
  language: "en" | "kn";
  onKarmaEarned: (points: number) => void;
}

type SubTab = "tips" | "knowledge" | "quiz";

const AwarenessHub = ({ language, onKarmaEarned }: AwarenessHubProps) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>("tips");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);

  const content = {
    en: {
      title: "Awareness Hub",
      dailyTips: "Daily Tips",
      knowledgeBank: "Knowledge Bank",
      quiz: "Quiz",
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
      fines: [
        { violation: "No Helmet", fine: "₹500" },
        { violation: "Signal Jump", fine: "₹500" },
        { violation: "Wrong Side", fine: "₹1,000" },
        { violation: "No Seat Belt", fine: "₹500" },
        { violation: "Over Speeding", fine: "₹1,000" },
        { violation: "Drunk Driving", fine: "₹10,000" },
        { violation: "Using Mobile", fine: "₹1,500" },
      ],
      searchPlaceholder: "Search violations...",
      quizQuestion: "What does a continuous yellow line mean?",
      quizOptions: ["Stop", "Overtake with care", "Do not overtake"],
      correctAnswer: 2,
      correct: "Correct! +10 Karma",
      incorrect: "Incorrect. Try again!",
    },
    kn: {
      title: "ಜಾಗೃತಿ ಕೇಂದ್ರ",
      dailyTips: "ದೈನಿಕ ಸಲಹೆಗಳು",
      knowledgeBank: "ಜ್ಞಾನ ಭಂಡಾರ",
      quiz: "ಕ್ವಿಜ್",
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
      fines: [
        { violation: "ಹೆಲ್ಮೆಟ್ ಇಲ್ಲ", fine: "₹500" },
        { violation: "ಸಿಗ್ನಲ್ ಜಂಪ್", fine: "₹500" },
        { violation: "ತಪ್ಪು ಕಡೆ", fine: "₹1,000" },
        { violation: "ಸೀಟ್ ಬೆಲ್ಟ್ ಇಲ್ಲ", fine: "₹500" },
        { violation: "ಅತಿ ವೇಗ", fine: "₹1,000" },
        { violation: "ಕುಡಿದು ಚಾಲನೆ", fine: "₹10,000" },
        { violation: "ಮೊಬೈಲ್ ಬಳಕೆ", fine: "₹1,500" },
      ],
      searchPlaceholder: "ಉಲ್ಲಂಘನೆಗಳನ್ನು ಹುಡುಕಿ...",
      quizQuestion: "ನಿರಂತರ ಹಳದಿ ರೇಖೆ ಏನು ಅರ್ಥ?",
      quizOptions: ["ನಿಲ್ಲಿಸಿ", "ಎಚ್ಚರಿಕೆಯಿಂದ ಓವರ್‌ಟೇಕ್ ಮಾಡಿ", "ಓವರ್‌ಟೇಕ್ ಮಾಡಬೇಡಿ"],
      correctAnswer: 2,
      correct: "ಸರಿ! +10 ಕರ್ಮ",
      incorrect: "ತಪ್ಪು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ!",
    },
  };

  const t = content[language];

  const handleQuizAnswer = (index: number) => {
    setSelectedAnswer(index);
    setQuizAnswered(true);

    if (index === t.correctAnswer) {
      onKarmaEarned(10);
      toast.success(t.correct);
    } else {
      toast.error(t.incorrect);
    }
  };

  const resetQuiz = () => {
    setSelectedAnswer(null);
    setQuizAnswered(false);
  };

  const filteredFines = t.fines.filter((item) =>
    item.violation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const subTabs = [
    { id: "tips" as SubTab, label: t.dailyTips, icon: Lightbulb },
    { id: "knowledge" as SubTab, label: t.knowledgeBank, icon: Book },
    { id: "quiz" as SubTab, label: t.quiz, icon: HelpCircle },
  ];

  return (
    <div className="container py-6 space-y-6 pb-24">
      <h1 className="text-2xl font-bold">{t.title}</h1>

      {/* Sub-tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {subTabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeSubTab === tab.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveSubTab(tab.id)}
            className="shrink-0"
          >
            <tab.icon className="w-4 h-4 mr-2" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Daily Tips */}
      {activeSubTab === "tips" && (
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
          {t.tips.map((tip) => (
            <Card
              key={tip.id}
              variant="cyber"
              className="shrink-0 w-[280px]"
            >
              <CardContent className="p-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <tip.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">{tip.title}</h3>
                <p className="text-sm text-muted-foreground">{tip.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Knowledge Bank */}
      {activeSubTab === "knowledge" && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="space-y-2">
            {filteredFines.map((item, index) => (
              <Card key={index} variant="cyber">
                <CardContent className="p-4 flex items-center justify-between">
                  <span className="font-medium">{item.violation}</span>
                  <span className="text-destructive font-bold">{item.fine}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Quiz */}
      {activeSubTab === "quiz" && (
        <Card variant="gradient" className="overflow-hidden">
          <CardContent className="p-6 space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-lg font-bold">{t.quizQuestion}</h2>
            </div>

            <div className="space-y-3">
              {t.quizOptions.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === t.correctAnswer;
                const showResult = quizAnswered && isSelected;

                return (
                  <button
                    key={index}
                    onClick={() => !quizAnswered && handleQuizAnswer(index)}
                    disabled={quizAnswered}
                    className={cn(
                      "w-full p-4 rounded-lg border text-left transition-all",
                      quizAnswered
                        ? isCorrect
                          ? "bg-success/10 border-success"
                          : isSelected
                          ? "bg-destructive/10 border-destructive"
                          : "bg-secondary/50 border-border opacity-50"
                        : "bg-secondary/50 border-border hover:border-primary hover:bg-primary/5"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showResult && (
                        isCorrect ? (
                          <Check className="w-5 h-5 text-success" />
                        ) : (
                          <X className="w-5 h-5 text-destructive" />
                        )
                      )}
                      {quizAnswered && isCorrect && !isSelected && (
                        <Check className="w-5 h-5 text-success" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {quizAnswered && (
              <Button onClick={resetQuiz} variant="outline" className="w-full">
                Try Another Question
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AwarenessHub;
