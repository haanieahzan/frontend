import { useState, useEffect } from "react";
import { Award, ChevronRight, ArrowRight, X, HelpCircle, Plus, Clock, AlertCircle, CheckCircle, Trophy, Play, RotateCcw } from "lucide-react";
import { PRP } from "@/app/lib/constants";
import { quizQuestions } from "@/app/lib/mockData";
import { Btn, Badge } from "@/app/components/shared";

// ─── Quiz page ────────────────────────────────────────────────────────────────

export default function QuizPage() {
  const [state, setState] = useState<"start" | "active" | "done">("start");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(quizQuestions.length).fill(null));
  const [selected, setSelected] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(600);
  const [difficulty, setDifficulty] = useState("Medium");
  const [showExp, setShowExp] = useState<number | null>(null);

  useEffect(() => {
    if (state !== "active") return;
    const t = setInterval(() => setTimeLeft((v) => { if (v <= 1) { setState("done"); return 0; } return v - 1; }), 1000);
    return () => clearInterval(t);
  }, [state]);

  const selectAnswer = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    const a = [...answers]; a[current] = i; setAnswers(a);
  };
  const next = () => {
    if (current < quizQuestions.length - 1) { setCurrent(current + 1); setSelected(null); }
    else setState("done");
  };
  const restart = () => { setState("start"); setCurrent(0); setAnswers(Array(quizQuestions.length).fill(null)); setSelected(null); setTimeLeft(600); setShowExp(null); };

  const score = answers.filter((a, i) => a === quizQuestions[i].correct).length;
  const pct = Math.round((score / quizQuestions.length) * 100);
  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");
  const q = quizQuestions[current];

  if (state === "start") return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-8 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-[var(--lm-surface)] flex items-center justify-center mx-auto mb-4">
          <HelpCircle size={28} style={{ color: PRP }} />
        </div>
        <h2 className="text-2xl font-extrabold text-[var(--lm-text)] mb-2" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Quiz Center</h2>
        <p className="text-sm text-[var(--lm-text-faint)] mb-6">AI-generated questions from your uploaded study materials</p>
        <div className="bg-[#FAF8FF] rounded-xl p-4 text-left mb-5 space-y-2">
          {[["Questions", "5"], ["Time Limit", "10 minutes"], ["Source", "Research Methods + Critical Thinking"]].map(([l, v]) => (
            <div key={l} className="flex justify-between text-sm"><span className="text-[var(--lm-text-faint)]">{l}</span><span className="font-semibold text-[var(--lm-text)]">{v}</span></div>
          ))}
        </div>
        <div className="flex gap-2 justify-center mb-5">
          {["Easy", "Medium", "Hard"].map((d) => (
            <button key={d} onClick={() => setDifficulty(d)}
              className={`px-5 py-2 rounded-xl text-sm font-bold transition-colors ${difficulty === d ? "text-white" : "bg-[var(--lm-surface)] text-[var(--lm-text-faint)] hover:text-[var(--lm-text)]"}`}
              style={difficulty === d ? { backgroundColor: PRP } : {}}>
              {d}
            </button>
          ))}
        </div>
        <Btn variant="gradient" size="lg" onClick={() => setState("active")}><Play size={17} /> Start Quiz</Btn>
      </div>
    </div>
  );

  if (state === "done") return (
    <div className="p-6 max-w-2xl mx-auto space-y-5">
      <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-8 text-center shadow-sm">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${pct >= 80 ? "bg-[#ECFDF5]" : pct >= 60 ? "bg-[#FFFBEB]" : "bg-[#FEF2F2]"}`}>
          {pct >= 80 ? <Trophy size={32} className="text-[#059669]" /> : pct >= 60 ? <Award size={32} className="text-[#D97706]" /> : <AlertCircle size={32} className="text-[#DC2626]" />}
        </div>
        <h2 className="text-2xl font-extrabold text-[var(--lm-text)] mb-1" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
          {pct >= 80 ? "Excellent Work!" : pct >= 60 ? "Good Effort!" : "Keep Studying!"}
        </h2>
        <p className="text-sm text-[var(--lm-text-faint)] mb-4">You scored {score}/{quizQuestions.length} questions</p>
        <p className="text-6xl font-extrabold mb-3" style={{ color: pct >= 80 ? "#059669" : pct >= 60 ? "#D97706" : "#DC2626", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{pct}%</p>
        <div className="h-3 bg-[var(--lm-surface)] rounded-full overflow-hidden mb-6">
          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: pct >= 80 ? "#059669" : pct >= 60 ? "#D97706" : "#DC2626" }} />
        </div>
        <div className="space-y-3 text-left mb-5">
          {quizQuestions.map((qq, i) => {
            const correct = answers[i] === qq.correct;
            return (
              <div key={i} className={`rounded-xl p-4 border ${correct ? "bg-[#ECFDF5] border-[#A7F3D0]" : "bg-[#FEF2F2] border-[#FECACA]"}`}>
                <div className="flex items-start gap-2 mb-1">
                  {correct ? <CheckCircle size={15} className="text-[#059669] mt-0.5 flex-shrink-0" /> : <AlertCircle size={15} className="text-[#DC2626] mt-0.5 flex-shrink-0" />}
                  <p className="text-sm font-semibold text-[var(--lm-text)]">{qq.question}</p>
                </div>
                <button onClick={() => setShowExp(showExp === i ? null : i)} className="text-xs font-semibold ml-6 hover:underline" style={{ color: PRP }}>
                  {showExp === i ? "Hide" : "Show"} AI Explanation
                </button>
                {showExp === i && <p className="text-xs text-[#475569] mt-2 ml-6 leading-relaxed bg-[var(--lm-card-bg)]/60 rounded-lg p-2">{qq.explanation}</p>}
              </div>
            );
          })}
        </div>
        <div className="flex gap-3 justify-center">
          <Btn variant="outline" onClick={restart}><RotateCcw size={14} /> Retake Quiz</Btn>
          <Btn variant="gradient">View Recommendations <ArrowRight size={14} /></Btn>
        </div>
      </div>
    </div>
  );

  const progress = ((current + (selected !== null ? 1 : 0)) / quizQuestions.length) * 100;
  return (
    <div className="p-6 max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[var(--lm-text-faint)]">Question {current + 1} / {quizQuestions.length}</span>
        <div className={`flex items-center gap-2 font-mono text-sm font-bold px-3 py-1.5 rounded-xl ${timeLeft < 120 ? "bg-[#FEF2F2] text-[#DC2626]" : "bg-[var(--lm-surface)] text-[var(--lm-text)]"}`}>
          <Clock size={13} /> {mm}:{ss}
        </div>
        <Badge color={difficulty === "Easy" ? "green" : difficulty === "Medium" ? "amber" : "red"}>{difficulty}</Badge>
      </div>
      <div className="h-2 bg-[var(--lm-surface)] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: PRP }} />
      </div>
      <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-6 shadow-sm">
        <p className="text-base font-semibold text-[var(--lm-text)] leading-relaxed mb-5">{q.question}</p>
        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let cls = "border-[rgba(109,40,217,0.12)] bg-[#FAF8FF] hover:border-[#7C3AED] hover:bg-[var(--lm-surface)]";
            if (selected !== null) {
              if (i === q.correct) cls = "border-[#059669] bg-[#ECFDF5]";
              else if (i === selected && selected !== q.correct) cls = "border-[#DC2626] bg-[#FEF2F2]";
              else cls = "border-[var(--lm-border)] bg-[#FAF8FF] opacity-60";
            }
            return (
              <button key={i} onClick={() => selectAnswer(i)}
                className={`w-full text-left px-4 py-3.5 rounded-xl text-sm font-medium transition-all flex items-center gap-3 border ${cls}`}>
                <span className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center flex-shrink-0 text-xs font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
                {selected !== null && i === q.correct && <CheckCircle size={15} className="text-[#059669] ml-auto" />}
                {selected !== null && i === selected && i !== q.correct && <AlertCircle size={15} className="text-[#DC2626] ml-auto" />}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className="mt-4 p-3 bg-[var(--lm-surface)] rounded-xl border border-[#C4B5FD]">
            <p className="text-xs font-bold mb-1" style={{ color: PRP }}>AI Explanation</p>
            <p className="text-xs text-[#5B21B6] leading-relaxed">{q.explanation}</p>
          </div>
        )}
      </div>
      <div className="flex justify-between">
        <Btn variant="ghost" onClick={restart}><X size={13} /> Exit</Btn>
        <Btn variant="gradient" onClick={next} disabled={selected === null}>
          {current < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"} <ChevronRight size={13} />
        </Btn>
      </div>
    </div>
  );
}

