import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Seo, breadcrumbLd, SITE_URL } from "@/components/Seo";
import { courseLd } from "@/components/JsonLd";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import hljs from "highlight.js/lib/core";
import cSyntax from "highlight.js/lib/languages/c";
import cppSyntax from "highlight.js/lib/languages/cpp";
import javaSyntax from "highlight.js/lib/languages/java";
import pythonSyntax from "highlight.js/lib/languages/python";
import jsSyntax from "highlight.js/lib/languages/javascript";
import tsSyntax from "highlight.js/lib/languages/typescript";
import sqlSyntax from "highlight.js/lib/languages/sql";
import xmlSyntax from "highlight.js/lib/languages/xml";
import cssSyntax from "highlight.js/lib/languages/css";
import bashSyntax from "highlight.js/lib/languages/bash";
import jsonSyntax from "highlight.js/lib/languages/json";
import { ModuleLearningWorkspace } from "./ModuleLearningWorkspace";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseSeoContentSection } from "@/components/CourseSeoContent";
import { getSeoSpec } from "@/data/seoMeta";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Zap,
  BookOpen,
  ListChecks,
  Timer,
  Award,
  Trophy,
  Play,
  ArrowLeft,
  Sparkles,
  ChevronRight,
  Copy,
  Check,
  Code2,
  GraduationCap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CourseModule } from "@/data/courseModuleTypes";

export interface LanguageCoursePageProps {
  storageKey: string;
  modules: CourseModule[];
  meta: {
    badge: string; // e.g. "Free Programming Course"
    title: string;
    subtitle: string;
    description: string;
    heroIcon?: LucideIcon;
    heroGradient?: string; // tailwind gradient class fragment
    duration: string;
    difficulty: string;
    tagline: string; // interview ready etc.
    seoTitle: string;
    seoDescription: string;
    backTo?: { href: string; label: string };
  };
}

hljs.registerLanguage("c", cSyntax);
for (const [name, syntax] of Object.entries({ cpp: cppSyntax, java: javaSyntax, python: pythonSyntax, javascript: jsSyntax, typescript: tsSyntax, sql: sqlSyntax, xml: xmlSyntax, css: cssSyntax, bash: bashSyntax, json: jsonSyntax })) hljs.registerLanguage(name, syntax);

function CodeBlock({ code, lang, syntaxColors = false }: { code: string; lang?: string; syntaxColors?: boolean }) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");
  const normalizedLang = ({ js: "javascript", ts: "typescript", py: "python", html: "xml", sh: "bash", cplusplus: "cpp" } as Record<string, string>)[lang ?? ""] ?? lang;
  const highlighted = syntaxColors ? normalizedLang && hljs.getLanguage(normalizedLang) ? hljs.highlight(code, { language: normalizedLang }).value : hljs.highlightAuto(code).value : undefined;
  return (
    <div className={`my-5 rounded-lg border border-border bg-muted/40 overflow-hidden ${syntaxColors ? "td-syntax-block" : ""}`}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/60">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Code2 className="w-3.5 h-3.5" /> {lang || "code"}
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 px-2 text-xs"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch { setCopied(false); }
          }}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span className="ml-1">{copied ? "Copied" : "Copy"}</span>
        </Button>
      </div>
      <pre className="p-4 text-xs md:text-sm overflow-x-auto font-mono leading-relaxed bg-background/40">
        {highlighted !== undefined ? <code dangerouslySetInnerHTML={{ __html: highlighted }} /> : <code className="text-foreground">
          {lines.map((ln, idx) => (
            <div key={idx} className="flex">
              <span className="select-none text-muted-foreground/50 pr-4 text-right w-8 shrink-0">
                {idx + 1}
              </span>
              <span className="whitespace-pre">{ln || " "}</span>
            </div>
          ))}
        </code>}
      </pre>
    </div>
  );
}

export function MarkdownContent({ content, syntaxColors = false }: { content: string; syntaxColors?: boolean }) {
  return (
    <div className="text-foreground/90">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => (
            <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground mt-8 mb-3 first:mt-0">{children}</h3>
          ),
          h3: ({ children }) => (
            <h4 className="text-base md:text-lg font-semibold text-foreground mt-6 mb-2">{children}</h4>
          ),
          h4: ({ children }) => (
            <h5 className="text-sm md:text-base font-semibold text-foreground/90 mt-4 mb-1.5">{children}</h5>
          ),
          p: ({ children }) => (
            <p className="text-sm md:text-[15px] leading-relaxed my-3 text-foreground/85">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-6 my-3 space-y-1.5 text-sm md:text-[15px] text-foreground/85">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-6 my-3 space-y-1.5 text-sm md:text-[15px] text-foreground/85">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
          em: ({ children }) => <em className="italic text-foreground/90">{children}</em>,
          hr: () => <hr className="my-6 border-border/70" />,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary/40 bg-primary/5 pl-4 pr-3 py-2 my-4 text-sm italic text-foreground/85 rounded-r">{children}</blockquote>
          ),
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-primary/80">{children}</a>
          ),
          table: ({ children }) => (
            <div className="my-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm border-collapse">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-muted/60 text-foreground">{children}</thead>,
          tr: ({ children }) => <tr className="border-b border-border last:border-0">{children}</tr>,
          th: ({ children }) => (
            <th className="text-left font-semibold px-3 py-2 border-r border-border last:border-0">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3 py-2 align-top border-r border-border last:border-0 text-foreground/85">{children}</td>
          ),
          code: ({ inline, className, children }: any) => {
            const text = String(children ?? "").replace(/\n$/, "");
            if (inline || (!className && !String(children).includes("\n"))) {
              return (
                <code className="px-1.5 py-0.5 rounded bg-muted text-primary font-mono text-[0.85em]">{text}</code>
              );
            }
            const langMatch = /language-(\w+)/.exec(className || "");
            return <CodeBlock code={text} lang={langMatch?.[1]} syntaxColors={syntaxColors} />;
          },
          pre: ({ children }) => <>{children}</>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export function ModuleQuiz({
  moduleNum,
  questions,
}: {
  moduleNum: number;
  questions: CourseModule["quiz"];
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = Object.entries(answers).filter(
    ([i, a]) => questions[Number(i)]?.answer === a,
  ).length;
  return (
    <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Award className="w-4 h-4 text-primary" />
        <h4 className="font-semibold text-foreground">Module {moduleNum} Quiz</h4>
      </div>
      <div className="space-y-5">
        {questions.map((q, i) => (
          <div key={i}>
            <div className="text-sm font-medium mb-2 text-foreground">{i + 1}. {q.q}</div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((opt, oi) => {
                const picked = answers[i] === oi;
                const correct = submitted && q.answer === oi;
                const wrong = submitted && picked && q.answer !== oi;
                return (
                  <Button variant="outline"
                    key={oi}
                    onClick={() => !submitted && setAnswers({ ...answers, [i]: oi })}
                    className={`h-auto whitespace-normal justify-start text-left text-sm px-3 py-2 rounded-md border transition-colors ${
                      correct
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : wrong
                          ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300"
                          : picked
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border hover:border-primary/50 text-foreground/80"
                    }`}
                  >
                    {opt}
                  </Button>
                );
              })}
            </div>
            {submitted && (
              <div className="mt-2 text-xs text-muted-foreground">
                <span className="font-medium text-primary">Explanation:</span> {q.explanation}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3 items-center">
        {!submitted ? (
          <Button size="sm" onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length !== questions.length}>
            Submit Quiz
          </Button>
        ) : (
          <>
            <Badge variant="secondary">Score: {score} / {questions.length}</Badge>
            <Button size="sm" variant="outline" onClick={() => { setAnswers({}); setSubmitted(false); }}>Retry</Button>
          </>
        )}
      </div>
    </div>
  );
}

export default function LanguageCoursePage({ storageKey, modules, meta }: LanguageCoursePageProps) {
  const { pathname } = useLocation();
  return <div className="td-c-course min-h-screen bg-background text-foreground">
    <Seo title={getSeoSpec(pathname)?.title ?? meta.seoTitle} description={getSeoSpec(pathname)?.description ?? meta.seoDescription} path={pathname} jsonLd={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Courses", path: "/premium-vault" }, { name: meta.title, path: pathname }]), courseLd({ name: meta.title, description: meta.description, url: `${SITE_URL}${pathname}`, modules: modules.map(m => m.title) })]} />
    <Navbar />
    <ModuleLearningWorkspace modules={modules} storageKey={storageKey} title={meta.title} subtitle={meta.subtitle} description={meta.description} badge={meta.badge} />
    <CourseSeoContentSection id={storageKey} courseTitle={meta.title} moduleTitles={modules.map(m => m.title)} tier="free" />
    <Footer />
  </div>;
}
