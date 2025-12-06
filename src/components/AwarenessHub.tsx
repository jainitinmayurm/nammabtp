import { useState } from "react";
import { Lightbulb, Book, HelpCircle, CloudRain, Construction, Search, Check, X, Trophy, RotateCcw } from "lucide-react";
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

const quizQuestions = [
  {
    question: "What does a flashing RED traffic signal mean?",
    questionKn: "ಮಿನುಗುವ ಕೆಂಪು ಟ್ರಾಫಿಕ್ ಸಿಗ್ನಲ್ ಏನು ಅರ್ಥ?",
    options: [
      "Slow down and proceed",
      "Stop, look, and proceed only if safe",
      "The signal is broken",
      "Wait for Green light",
    ],
    optionsKn: [
      "ನಿಧಾನವಾಗಿ ಮುಂದುವರಿಯಿರಿ",
      "ನಿಲ್ಲಿಸಿ, ನೋಡಿ, ಸುರಕ್ಷಿತವಾದರೆ ಮಾತ್ರ ಮುಂದುವರಿಯಿರಿ",
      "ಸಿಗ್ನಲ್ ಹಾಳಾಗಿದೆ",
      "ಹಸಿರು ದೀಪಕ್ಕಾಗಿ ಕಾಯಿರಿ",
    ],
    correctAnswer: 1,
  },
  {
    question: "Who has the Right-of-Way at an un-signaled roundabout?",
    questionKn: "ಸಿಗ್ನಲ್ ಇಲ್ಲದ ವೃತ್ತದಲ್ಲಿ ಯಾರಿಗೆ ಮೊದಲ ಹಕ್ಕು?",
    options: [
      "Traffic entering the circle",
      "The largest vehicle",
      "Traffic already inside on your right",
      "Whoever honks first",
    ],
    optionsKn: [
      "ವೃತ್ತಕ್ಕೆ ಪ್ರವೇಶಿಸುವ ವಾಹನಗಳು",
      "ದೊಡ್ಡ ವಾಹನ",
      "ನಿಮ್ಮ ಬಲಗಡೆ ವೃತ್ತದಲ್ಲಿ ಈಗಾಗಲೇ ಇರುವ ವಾಹನಗಳು",
      "ಮೊದಲು ಹಾರ್ನ್ ಮಾಡಿದವರು",
    ],
    correctAnswer: 2,
  },
  {
    question: "What does a continuous (solid) Yellow line indicate?",
    questionKn: "ನಿರಂತರ (ಘನ) ಹಳದಿ ರೇಖೆ ಏನು ಸೂಚಿಸುತ್ತದೆ?",
    options: [
      "Overtaking allowed",
      "Parking allowed",
      "Speed limit ends",
      "No overtaking or crossing the line",
    ],
    optionsKn: [
      "ಓವರ್‌ಟೇಕ್ ಅನುಮತಿ",
      "ಪಾರ್ಕಿಂಗ್ ಅನುಮತಿ",
      "ವೇಗ ಮಿತಿ ಮುಗಿಯುತ್ತದೆ",
      "ಓವರ್‌ಟೇಕ್ ಅಥವಾ ರೇಖೆ ದಾಟುವುದು ನಿಷೇಧ",
    ],
    correctAnswer: 3,
  },
  {
    question: "What is the rule for a 'Yellow Box' junction?",
    questionKn: "'ಹಳದಿ ಬಾಕ್ಸ್' ಜಂಕ್ಷನ್‌ನ ನಿಯಮ ಏನು?",
    options: [
      "VIP Parking zone",
      "Do not enter unless your exit is clear",
      "Pedestrian crossing only",
      "U-Turn spot",
    ],
    optionsKn: [
      "VIP ಪಾರ್ಕಿಂಗ್ ವಲಯ",
      "ನಿಮ್ಮ ನಿರ್ಗಮನ ಸ್ಪಷ್ಟವಾಗಿರದ ಹೊರತು ಪ್ರವೇಶಿಸಬೇಡಿ",
      "ಪಾದಚಾರಿ ದಾಟುವಿಕೆ ಮಾತ್ರ",
      "U-ಟರ್ನ್ ಸ್ಥಳ",
    ],
    correctAnswer: 1,
  },
  {
    question: "Can you take a 'Free Left' at a Red Light?",
    questionKn: "ಕೆಂಪು ದೀಪದಲ್ಲಿ 'ಉಚಿತ ಎಡ' ತೆಗೆದುಕೊಳ್ಳಬಹುದೇ?",
    options: [
      "Yes, always",
      "Yes, if no police are watching",
      "Only if a sign explicitly permits it",
      "Only at night",
    ],
    optionsKn: [
      "ಹೌದು, ಯಾವಾಗಲೂ",
      "ಹೌದು, ಪೊಲೀಸರು ನೋಡದಿದ್ದರೆ",
      "ಚಿಹ್ನೆ ಸ್ಪಷ್ಟವಾಗಿ ಅನುಮತಿಸಿದರೆ ಮಾತ್ರ",
      "ರಾತ್ರಿ ಮಾತ್ರ",
    ],
    correctAnswer: 2,
  },
];

const AwarenessHub = ({ language, onKarmaEarned }: AwarenessHubProps) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>("quiz");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const content = {
    en: {
      title: "Awareness Hub",
      dailyTips: "Daily Tips",
      knowledgeBank: "Knowledge Bank",
      quiz: "Quiz",
      tips: [
        { id: 1, icon: CloudRain, title: "Heavy Rain in Hebbal?", desc: "Use Fog Lights and maintain safe distance." },
        { id: 2, icon: Construction, title: "Junction Blocked at Tin Factory", desc: "Take Outer Ring Road instead." },
        { id: 3, icon: Lightbulb, title: "Night Driving Tip", desc: "Dim your high beam when vehicles approach." },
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
      correct: "Correct!",
      incorrect: "Incorrect",
      nextQuestion: "Next Question",
      quizComplete: "Quiz Complete!",
      yourScore: "You scored",
      outOf: "out of 50",
      karmaAdded: "Karma added to your profile!",
      tryAgain: "Try Again",
      questionOf: "Question",
    },
    kn: {
      title: "ಜಾಗೃತಿ ಕೇಂದ್ರ",
      dailyTips: "ದೈನಿಕ ಸಲಹೆಗಳು",
      knowledgeBank: "ಜ್ಞಾನ ಭಂಡಾರ",
      quiz: "ಕ್ವಿಜ್",
      tips: [
        { id: 1, icon: CloudRain, title: "ಹೆಬ್ಬಾಳದಲ್ಲಿ ಭಾರಿ ಮಳೆ?", desc: "ಫಾಗ್ ಲೈಟ್ ಬಳಸಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಅಂತರ ಕಾಪಾಡಿ." },
        { id: 2, icon: Construction, title: "ಟಿನ್ ಫ್ಯಾಕ್ಟರಿ ಜಂಕ್ಷನ್ ತಡೆ", desc: "ಬದಲಿಗೆ ಔಟರ್ ರಿಂಗ್ ರೋಡ್ ತೆಗೆದುಕೊಳ್ಳಿ." },
        { id: 3, icon: Lightbulb, title: "ರಾತ್ರಿ ಚಾಲನೆ ಸಲಹೆ", desc: "ವಾಹನಗಳು ಬಂದಾಗ ಹೈ ಬೀಮ್ ಮಂದಗೊಳಿಸಿ." },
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
      correct: "ಸರಿ!",
      incorrect: "ತಪ್ಪು",
      nextQuestion: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",
      quizComplete: "ಕ್ವಿಜ್ ಮುಗಿಯಿತು!",
      yourScore: "ನಿಮ್ಮ ಸ್ಕೋರ್",
      outOf: "50 ರಲ್ಲಿ",
      karmaAdded: "ಕರ್ಮ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ!",
      tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      questionOf: "ಪ್ರಶ್ನೆ",
    },
  };

  const t = content[language];
  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleAnswerClick = (index: number) => {
    if (answered) return;
    
    setSelectedAnswer(index);
    setAnswered(true);

    if (index === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 10);
      toast.success(`${t.correct} +10 Karma`);
    } else {
      toast.error(t.incorrect);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowScore(true);
      onKarmaEarned(score + (selectedAnswer === currentQuestion.correctAnswer ? 10 : 0));
      toast.success(`🎉 +${score + (selectedAnswer === currentQuestion.correctAnswer ? 10 : 0)} ${t.karmaAdded}`);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setAnswered(false);
  };

  const filteredFines = t.fines.filter((item) =>
    item.violation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const subTabs = [
    { id: "quiz" as SubTab, label: t.quiz, icon: HelpCircle },
    { id: "knowledge" as SubTab, label: t.knowledgeBank, icon: Book },
    { id: "tips" as SubTab, label: t.dailyTips, icon: Lightbulb },
  ];

  const getQuestionText = () => language === "en" ? currentQuestion.question : currentQuestion.questionKn;
  const getOptions = () => language === "en" ? currentQuestion.options : currentQuestion.optionsKn;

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
            <Card key={tip.id} variant="cyber" className="shrink-0 w-[280px]">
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
        <>
          {!showScore ? (
            <Card variant="gradient" className="overflow-hidden">
              <CardContent className="p-6 space-y-6">
                {/* Progress */}
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{t.questionOf} {currentQuestionIndex + 1} / {quizQuestions.length}</span>
                  <span className="font-semibold text-primary">{score} pts</span>
                </div>
                
                {/* Progress bar */}
                <div className="h-1 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <HelpCircle className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-lg font-bold leading-relaxed">{getQuestionText()}</h2>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {getOptions().map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === currentQuestion.correctAnswer;
                    
                    let buttonClass = "w-full p-4 rounded-lg border text-left transition-all duration-200 ";
                    
                    if (answered) {
                      if (isCorrect) {
                        buttonClass += "bg-success/20 border-success text-success";
                      } else if (isSelected && !isCorrect) {
                        buttonClass += "bg-destructive/20 border-destructive text-destructive";
                      } else {
                        buttonClass += "bg-secondary/30 border-border opacity-50";
                      }
                    } else {
                      buttonClass += "bg-secondary/50 border-border hover:border-primary hover:bg-primary/5";
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleAnswerClick(index)}
                        disabled={answered}
                        className={buttonClass}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm">{option}</span>
                          {answered && isCorrect && (
                            <Check className="w-5 h-5 text-success shrink-0" />
                          )}
                          {answered && isSelected && !isCorrect && (
                            <X className="w-5 h-5 text-destructive shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Next Button */}
                {answered && (
                  <Button onClick={handleNextQuestion} className="w-full" size="lg">
                    {currentQuestionIndex < quizQuestions.length - 1 ? t.nextQuestion : t.quizComplete}
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            /* Score Summary */
            <Card variant="gradient" className="overflow-hidden">
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto">
                  <Trophy className="w-10 h-10 text-success" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2">{t.quizComplete}</h2>
                  <p className="text-4xl font-bold text-primary mb-2">
                    {score} <span className="text-lg text-muted-foreground">{t.outOf}</span>
                  </p>
                  <p className="text-success font-medium">🎉 +{score} {t.karmaAdded}</p>
                </div>
                <Button onClick={resetQuiz} variant="outline" className="w-full" size="lg">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  {t.tryAgain}
                </Button>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};

export default AwarenessHub;
