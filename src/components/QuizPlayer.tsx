import { useState, useEffect, useCallback, useMemo } from "react";
import { QuizQuestion } from "@/data/assessmentQuizData";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import {
  Clock, CheckCircle2, XCircle, ArrowRight, ArrowLeft, RotateCcw,
  Trophy, Target, AlertTriangle, BarChart3, X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface QuizPlayerProps {
  categoryId: string;
  categoryTitle: string;
  questions: QuizQuestion[];
  durationMinutes: number;
  color: string;
  onClose: () => void;
  onResultSaved?: () => void;
}

interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  timeTaken: number;
  answers: (number | null)[];
}

export const QuizPlayer = ({
  categoryId,
  categoryTitle,
  questions,
  durationMinutes,
  color,
  onClose,
  onResultSaved,
}: QuizPlayerProps) => {
  const { user } = useAuth();
}: QuizPlayerProps) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  const startTime = useMemo(() => Date.now(), []);

  // Timer
  useEffect(() => {
    if (result) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleAnswer = (optionIndex: number) => {
    if (result) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = useCallback(async () => {
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    let score = 0;
    answers.forEach((a, i) => {
      if (a === questions[i].correctAnswer) score++;
    });
    const percentage = Math.round((score / questions.length) * 100);
    const quizResult: QuizResult = { score, total: questions.length, percentage, timeTaken, answers };
    setResult(quizResult);

    // Save to database
    if (user) {
      try {
        await supabase.from("assessment_results").insert({
          user_id: user.id,
          category_id: categoryId,
          category_title: categoryTitle,
          score,
          total: questions.length,
          percentage,
          time_taken: timeTaken,
        });
        onResultSaved?.();
      } catch (e) {
        console.error("Failed to save result:", e);
      }
    }
  }, [answers, questions, startTime, user, categoryId, categoryTitle, onResultSaved]);

  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = ((currentQ + 1) / questions.length) * 100;
  const isTimeWarning = timeLeft < 60 && !result;

  // ========== RESULT SCREEN ==========
  if (result && !reviewMode) {
    const grade =
      result.percentage >= 80 ? { label: "Excellent", icon: Trophy, color: "text-emerald-500", bg: "bg-emerald-500/10" } :
      result.percentage >= 60 ? { label: "Good", icon: Target, color: "text-blue-500", bg: "bg-blue-500/10" } :
      result.percentage >= 40 ? { label: "Needs Work", icon: AlertTriangle, color: "text-amber-500", bg: "bg-amber-500/10" } :
      { label: "Keep Practicing", icon: XCircle, color: "text-red-500", bg: "bg-red-500/10" };

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      >
        <div className="w-full max-w-lg">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6">
            {/* Header */}
            <div className="text-center">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${grade.bg} mb-4`}>
                <grade.icon className={`w-8 h-8 ${grade.color}`} />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground">{grade.label}!</h2>
              <p className="text-sm text-muted-foreground mt-1">{categoryTitle} Assessment</p>
            </div>

            {/* Score Circle */}
            <div className="flex justify-center">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" className="stroke-muted/20" />
                  <circle
                    cx="50" cy="50" r="42" fill="none" strokeWidth="8"
                    strokeDasharray={`${result.percentage * 2.64} 264`}
                    strokeLinecap="round"
                    className={result.percentage >= 60 ? "stroke-emerald-500" : result.percentage >= 40 ? "stroke-amber-500" : "stroke-red-500"}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-foreground">{result.percentage}%</span>
                  <span className="text-xs text-muted-foreground">{result.score}/{result.total}</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Correct", value: result.score, color: "text-emerald-500" },
                { label: "Wrong", value: result.total - result.score - answers.filter(a => a === null).length, color: "text-red-500" },
                { label: "Time", value: formatTime(result.timeTaken), color: "text-blue-500" },
              ].map(({ label, value, color: c }) => (
                <div key={label} className="text-center p-3 rounded-xl bg-muted/30 border border-border">
                  <p className={`text-lg font-bold ${c}`}>{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => { setReviewMode(true); setReviewIndex(0); }}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-muted/50 border border-border text-foreground font-medium hover:bg-muted transition-colors"
              >
                <BarChart3 className="w-4 h-4" /> Review Answers
              </button>
              <button
                onClick={onClose}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Done <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // ========== REVIEW MODE ==========
  if (result && reviewMode) {
    const q = questions[reviewIndex];
    const userAnswer = result.answers[reviewIndex];
    const isCorrect = userAnswer === q.correctAnswer;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      >
        <div className="w-full max-w-2xl">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-5">
            {/* Nav */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Review {reviewIndex + 1}/{questions.length}
              </span>
              <button onClick={() => setReviewMode(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Question */}
            <h3 className="text-lg font-bold text-foreground">{q.question}</h3>

            {/* Options */}
            <div className="space-y-2">
              {q.options.map((opt, i) => {
                const isUserPick = userAnswer === i;
                const isRight = q.correctAnswer === i;
                let cls = "border-border bg-muted/20 text-muted-foreground";
                if (isRight) cls = "border-emerald-500/50 bg-emerald-500/10 text-emerald-600";
                else if (isUserPick && !isRight) cls = "border-red-500/50 bg-red-500/10 text-red-500";

                return (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${cls}`}>
                    <span className="w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm">{opt}</span>
                    {isRight && <CheckCircle2 className="w-4 h-4 text-emerald-500 ml-auto shrink-0" />}
                    {isUserPick && !isRight && <XCircle className="w-4 h-4 text-red-500 ml-auto shrink-0" />}
                  </div>
                );
              })}
            </div>

            {/* Explanation */}
            <div className={`p-3 rounded-xl ${isCorrect ? "bg-emerald-500/10 border border-emerald-500/30" : "bg-amber-500/10 border border-amber-500/30"}`}>
              <p className="text-sm text-foreground"><strong>Explanation:</strong> {q.explanation}</p>
            </div>

            {/* Nav buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setReviewIndex(Math.max(0, reviewIndex - 1))}
                disabled={reviewIndex === 0}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-muted/50 border border-border text-foreground font-medium hover:bg-muted transition-colors disabled:opacity-30"
              >
                <ArrowLeft className="w-4 h-4" /> Previous
              </button>
              {reviewIndex < questions.length - 1 ? (
                <button
                  onClick={() => setReviewIndex(reviewIndex + 1)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setReviewMode(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  Back to Results
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // ========== QUIZ MODE ==========
  const q = questions[currentQ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex flex-col"
    >
      {/* Top bar */}
      <div className="border-b border-border bg-card/80 backdrop-blur-sm px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-display font-bold text-foreground text-sm md:text-base truncate">
              {categoryTitle}
            </h2>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${isTimeWarning ? "bg-red-500/10 text-red-500 animate-pulse" : "bg-muted/50 text-foreground"} font-mono text-sm font-bold`}>
            <Clock className="w-4 h-4" />
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="w-full bg-muted/30">
        <div
          className="h-1 bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6 md:py-8">
          {/* Question counter */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-medium text-muted-foreground">
              Question {currentQ + 1} of {questions.length}
            </span>
            <span className="text-xs text-muted-foreground">
              {answeredCount}/{questions.length} answered
            </span>
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6 leading-relaxed">
                {q.question}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {q.options.map((opt, i) => {
                  const isSelected = answers[currentQ] === i;
                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
                          : "border-border bg-card hover:border-primary/40 hover:bg-muted/30"
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                        isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30 text-muted-foreground"
                      }`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className={`text-sm md:text-base ${isSelected ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                        {opt}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Question dots */}
          <div className="flex flex-wrap gap-1.5 mt-8 justify-center">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQ(i)}
                className={`w-7 h-7 rounded-full text-[10px] font-bold transition-all ${
                  i === currentQ
                    ? "bg-primary text-primary-foreground scale-110"
                    : answers[i] !== null
                    ? "bg-primary/20 text-primary"
                    : "bg-muted/30 text-muted-foreground hover:bg-muted/50"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border bg-card/80 backdrop-blur-sm px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
            disabled={currentQ === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted/50 border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors disabled:opacity-30"
          >
            <ArrowLeft className="w-4 h-4" /> Prev
          </button>

          {currentQ < questions.length - 1 ? (
            <button
              onClick={() => setCurrentQ(currentQ + 1)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" /> Submit Quiz
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
