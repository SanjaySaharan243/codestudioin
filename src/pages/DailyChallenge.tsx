import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { PRICING, formatPrice } from "@/config/pricing";
import { 
  Code, Clock, Flame, Lightbulb, Eye, Play, 
  ChevronRight, Trophy, Lock, Crown 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import { safeErrorMessage } from "@/lib/safeError";

// Sample challenges (will be fetched from DB in production)
const sampleChallenges = [
  {
    id: "1",
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    problem_statement: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

**Example 1:**
\`\`\`
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: nums[0] + nums[1] == 9, so we return [0, 1].
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3,2,4], target = 6
Output: [1,2]
\`\`\`

**Constraints:**
- 2 <= nums.length <= 10^4
- -10^9 <= nums[i] <= 10^9`,
    hint: "Think about using a hash map to store numbers you've already seen...",
    solution_code: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Time: O(n), Space: O(n)`,
  },
];

export default function DailyChallenge() {
  const { user, isPremium } = useAuth();
  const [code, setCode] = useState("# Write your solution here\n\n");
  const [language, setLanguage] = useState("python");
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [hintText, setHintText] = useState("");
  const [solutionText, setSolutionText] = useState("");
  const [isLoadingHint, setIsLoadingHint] = useState(false);
  const [isLoadingSolution, setIsLoadingSolution] = useState(false);
  const [startTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const challenge = sampleChallenges[0];

  useEffect(() => {
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
    return () => clearInterval(timer);
  }, [startTime]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const streamAIResponse = async (action: "hint" | "solution") => {
    if (!user) { toast.error("Please sign in"); return; }
    if (!isPremium && action === "solution") { toast.error("Solution is a Premium feature"); return; }

    const setLoading = action === "hint" ? setIsLoadingHint : setIsLoadingSolution;
    const setText = action === "hint" ? setHintText : setSolutionText;
    const setShow = action === "hint" ? setShowHint : setShowSolution;

    setLoading(true);
    setShow(true);
    setText("");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not authenticated");

      const resp = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-hint`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
          body: JSON.stringify({
            problemStatement: challenge.problem_statement,
            userCode: code,
            action,
          }),
        }
      );

      if (!resp.ok) throw new Error("Failed to get AI response");

      const reader = resp.body?.getReader();
      if (!reader) throw new Error("No stream");
      const decoder = new TextDecoder();
      let full = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx: number;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") break;
          try {
            const parsed = JSON.parse(json);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) { full += content; setText(full); }
          } catch {}
        }
      }
    } catch (err: any) {
      toast.error(safeErrorMessage(err, "save your challenge progress"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary"><Flame className="w-3 h-3 mr-1" /> Daily Challenge</Badge>
              <Badge variant={challenge.difficulty === "Easy" ? "default" : "destructive"}>
                {challenge.difficulty}
              </Badge>
              <Badge variant="outline">{challenge.topic}</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{challenge.title}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="font-mono text-lg">{formatTime(elapsed)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Statement */}
          <div className="space-y-4">
            <Card>
              <CardContent className="pt-6 prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{challenge.problem_statement}</ReactMarkdown>
              </CardContent>
            </Card>

            {/* Hint */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => isPremium ? streamAIResponse("hint") : toast.error("Hints are a Premium feature")}
                disabled={isLoadingHint}
                className="flex-1"
              >
                {isPremium ? <Lightbulb className="w-4 h-4 mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
                {isLoadingHint ? "Loading..." : "Get AI Hint"}
                {!isPremium && <Crown className="w-3 h-3 ml-1 text-primary" />}
              </Button>
              <Button
                variant="outline"
                onClick={() => isPremium ? streamAIResponse("solution") : toast.error("Solution is a Premium feature")}
                disabled={isLoadingSolution}
                className="flex-1"
              >
                {isPremium ? <Eye className="w-4 h-4 mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
                {isLoadingSolution ? "Loading..." : "View Solution"}
                {!isPremium && <Crown className="w-3 h-3 ml-1 text-primary" />}
              </Button>
            </div>

            {showHint && hintText && (
              <Card>
                <CardContent className="pt-4 prose prose-sm dark:prose-invert max-w-none">
                  <h4 className="text-primary flex items-center gap-2"><Lightbulb className="w-4 h-4" /> Hint</h4>
                  <ReactMarkdown>{hintText}</ReactMarkdown>
                </CardContent>
              </Card>
            )}

            {showSolution && solutionText && (
              <Card>
                <CardContent className="pt-4 prose prose-sm dark:prose-invert max-w-none">
                  <h4 className="text-primary flex items-center gap-2"><Eye className="w-4 h-4" /> Solution</h4>
                  <ReactMarkdown>{solutionText}</ReactMarkdown>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Code Editor */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <select
                value={language}
                onChange={e => setLanguage(e.target.value)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
              >
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="javascript">JavaScript</option>
              </select>
              <Button onClick={() => toast.success("Code submitted! (Execution simulated)")}>
                <Play className="w-4 h-4 mr-2" /> Run Code
              </Button>
            </div>
            <textarea
              ref={textareaRef}
              value={code}
              onChange={e => setCode(e.target.value)}
              className="w-full h-[500px] font-mono text-sm bg-card border border-border rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              spellCheck={false}
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
