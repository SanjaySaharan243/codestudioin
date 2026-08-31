import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Target, CheckCircle2, XCircle, ArrowRight, BarChart3 } from "lucide-react";

const questions = [
  { q: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1, topic: "DSA" },
  { q: "Which data structure uses LIFO?", options: ["Queue", "Array", "Stack", "Tree"], correct: 2, topic: "DSA" },
  { q: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Logic", "Standard Query Language", "Sequential Query Loop"], correct: 0, topic: "Core CS" },
  { q: "What is a deadlock in OS?", options: ["A fast process", "Circular wait condition", "Memory leak", "Thread creation"], correct: 1, topic: "Core CS" },
  { q: "What is the worst-case of quicksort?", options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], correct: 2, topic: "DSA" },
  { q: "Which layer handles routing in OSI?", options: ["Transport", "Network", "Data Link", "Session"], correct: 1, topic: "Core CS" },
  { q: "What is 15% of 240?", options: ["36", "34", "38", "32"], correct: 0, topic: "Aptitude" },
  { q: "A train 200m long crosses a pole in 10s. Speed?", options: ["20 m/s", "72 km/h", "Both A & B", "None"], correct: 2, topic: "Aptitude" },
  { q: "HashMap average lookup time?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: 2, topic: "DSA" },
  { q: "Which normal form removes transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], correct: 2, topic: "Core CS" },
];

const SkillQuiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [finished, setFinished] = useState(false);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const newAnswers = [...answers];
    newAnswers[currentQ] = idx;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const score = answers.reduce<number>((acc, ans, i) => acc + (ans === questions[i].correct ? 1 : 0), 0);
  const percentage = Math.round((score / questions.length) * 100);

  const weakAreas = (() => {
    const topicScores: Record<string, { correct: number; total: number }> = {};
    questions.forEach((q, i) => {
      if (!topicScores[q.topic]) topicScores[q.topic] = { correct: 0, total: 0 };
      topicScores[q.topic].total++;
      if (answers[i] === q.correct) topicScores[q.topic].correct++;
    });
    return Object.entries(topicScores)
      .filter(([, v]) => v.correct / v.total < 0.6)
      .map(([k]) => k);
  })();

  if (finished) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-lg mx-auto px-4 pt-32 pb-20 text-center">
          <div className="p-8 rounded-3xl bg-card border border-border">
            {/* Score Ring */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--primary))" strokeWidth="8"
                  strokeDasharray={`${percentage * 3.27} 327`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-foreground">{percentage}%</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Placement Readiness Score</h2>
            <p className="text-muted-foreground mb-6">{score}/{questions.length} correct answers</p>

            {weakAreas.length > 0 && (
              <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                <p className="text-sm font-medium text-foreground mb-2">Weak Areas Detected:</p>
                <div className="flex items-center justify-center gap-2">
                  {weakAreas.map(a => (
                    <span key={a} className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-medium">{a}</span>
                  ))}
                </div>
              </div>
            )}

            <Link
              to="/premium-vault"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Boost Your Score with Premium <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const question = questions[currentQ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 pt-32 pb-20">
        <div className="p-8 rounded-3xl bg-card border border-border">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs text-muted-foreground font-medium">
              <BarChart3 className="w-3 h-3 inline-block mr-1 align-text-bottom" />
              Question {currentQ + 1}/{questions.length}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary text-xs font-medium text-muted-foreground">{question.topic}</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 rounded-full bg-secondary mb-8">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
          </div>

          <h3 className="text-lg font-semibold text-foreground mb-6">{question.q}</h3>

          <div className="space-y-3 mb-8">
            {question.options.map((opt, i) => {
              const isCorrect = selected !== null && i === question.correct;
              const isWrong = selected === i && i !== question.correct;
              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                    isCorrect
                      ? "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400"
                      : isWrong
                      ? "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400"
                      : selected !== null
                      ? "border-border text-muted-foreground"
                      : "border-border hover:border-primary/40 text-foreground"
                  }`}
                  disabled={selected !== null}
                >
                  <span className="flex items-center gap-2">
                    {isCorrect && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                    {isWrong && <XCircle className="w-4 h-4 text-red-500" />}
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <button
              onClick={handleNext}
              className="w-full px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              {currentQ < questions.length - 1 ? "Next Question" : "See Results"}
            </button>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SkillQuiz;
