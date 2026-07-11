import { BookOpen, Target, ArrowRight, HelpCircle, TrendingUp, Plus, Clock, Calendar, AlertCircle, Flame, Sparkles, Zap } from "lucide-react";
import { PRP, PRPM, IND } from "@/app/lib/constants";

// ─── AI Recommendations page ──────────────────────────────────────────────────

export default function AIRecommendationsPage() {
  const circumference = 2 * Math.PI * 52;
  const scoreOffset   = circumference * (1 - 88 / 100);
  const goalCirc      = 2 * Math.PI * 26;
  const goalOffset    = goalCirc * (1 - 0.7);

  const weakSkills = [
    { name: "Referencing",       pct: 45, color: "#EF4444" },
    { name: "Academic Writing",  pct: 68, color: "#F59E0B" },
    { name: "Critical Thinking", pct: 72, color: PRP },
  ];

  const schedule = [
    { day: "Mon", full: "Monday",    task: "Literature Review",  color: PRP },
    { day: "Tue", full: "Tuesday",   task: "Referencing",        color: IND },
    { day: "Wed", full: "Wednesday", task: "Practice Quiz",      color: "#059669" },
    { day: "Thu", full: "Thursday",  task: "Flashcards",         color: "#F59E0B" },
    { day: "Fri", full: "Friday",    task: "Revision",           color: "#EC4899" },
  ];

  return (
    <div className="p-6 flex gap-5 min-h-full">

      {/* ── Main content ─────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 space-y-5">

        {/* Hero card */}
        <div className="relative rounded-[20px] overflow-hidden p-7 shadow-lg"
          style={{ background: "linear-gradient(135deg,#1E1B4B 0%,#312E81 30%,#4F46E5 65%,#7C3AED 100%)" }}>
          {/* Decorative blobs */}
          <div className="absolute -top-16 -right-16 w-56 h-56 bg-[var(--lm-card-bg)]/5 rounded-full pointer-events-none" />
          <div className="absolute -bottom-12 left-1/2 w-40 h-40 bg-[var(--lm-card-bg)]/5 rounded-full pointer-events-none" />
          <div className="absolute top-6 right-48 w-20 h-20 bg-[var(--lm-card-bg)]/5 rounded-full pointer-events-none" />

          <div className="relative flex items-center justify-between gap-8">
            {/* Left */}
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 bg-[var(--lm-card-bg)]/15 rounded-full px-3 py-1 mb-4">
                <Sparkles size={12} className="text-yellow-300" />
                <span className="text-xs font-semibold text-white/90">AI Personalised</span>
              </div>
              <h2 className="text-[28px] font-extrabold text-white mb-2 leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                Good Morning, Emma 👋
              </h2>
              <p className="text-indigo-200 text-sm mb-6 max-w-md leading-relaxed">
                You are improving faster than last week.{" "}
                Focus on <span className="text-white font-semibold">Research Methods</span> today.
              </p>
              {/* Weekly progress bar */}
              <div className="max-w-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-indigo-300">Weekly Progress</span>
                  <span className="text-sm font-extrabold text-white">72%</span>
                </div>
                <div className="h-2.5 bg-[var(--lm-card-bg)]/20 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width: "72%", background: "linear-gradient(90deg,#A5B4FC,#FFFFFF)" }} />
                </div>
                <div className="flex justify-between mt-1.5">
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
                    <span key={d} className="text-[9px] text-indigo-400 font-medium">{d}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right – circular score */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <div className="relative bg-[var(--lm-card-bg)]/10 rounded-full p-2" style={{ width: 160, height: 160 }}>
                <svg className="w-full h-full -rotate-90" viewBox="0 0 156 156">
                  <circle cx="78" cy="78" r="52" fill="none"
                    stroke="rgba(255,255,255,0.15)" strokeWidth="12" />
                  <circle cx="78" cy="78" r="52" fill="none"
                    stroke="url(#scoreGrad)" strokeWidth="12"
                    strokeDasharray={circumference}
                    strokeDashoffset={scoreOffset}
                    strokeLinecap="round" />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop key="sg1" offset="0%" stopColor="#A5B4FC" />
                      <stop key="sg2" offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold text-white"
                    style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>88%</span>
                  <span className="text-[11px] text-indigo-200 font-medium">AI Score</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-white text-xs font-bold">Study Performance</p>
                <p className="text-indigo-300 text-[10px] flex items-center justify-center gap-1">
                  <TrendingUp size={10} /> +4% from last week
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2 × 2 Recommendation cards */}
        <div className="grid grid-cols-2 gap-4">

          {/* 1 – Study Material */}
          <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[var(--lm-surface)] flex items-center justify-center">
                <BookOpen size={20} style={{ color: PRP }} />
              </div>
              <span className="text-[10px] font-bold bg-[#FEF2F2] text-[#DC2626] px-2.5 py-1 rounded-full">Priority</span>
            </div>
            <p className="text-[9px] font-bold text-[var(--lm-text-faint)] uppercase tracking-widest mb-1">
              Recommended Study Material
            </p>
            <h3 className="text-base font-extrabold text-[var(--lm-text)] mb-2 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              Research Methods Chapter 4
            </h3>
            <div className="inline-flex items-center gap-1.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3 py-1.5 mb-3 self-start">
              <AlertCircle size={11} className="text-[#DC2626] flex-shrink-0" />
              <span className="text-[10px] font-semibold text-[#DC2626]">Low quiz performance detected</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--lm-text-faint)] mb-4">
              <Clock size={12} /><span>35 min read</span>
            </div>
            <div className="mt-auto">
              <button className="w-full flex items-center justify-center gap-2 text-white text-sm font-bold py-2.5 rounded-xl transition-opacity hover:opacity-90"
                style={{ background: `linear-gradient(135deg,${IND},${PRP})` }}>
                Start Learning <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* 2 – Quiz */}
          <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] flex items-center justify-center">
                <HelpCircle size={20} className="text-[#4F46E5]" />
              </div>
              <span className="text-[10px] font-bold bg-[#EEF2FF] text-[#4338CA] px-2.5 py-1 rounded-full">AI Generated</span>
            </div>
            <p className="text-[9px] font-bold text-[var(--lm-text-faint)] uppercase tracking-widest mb-1">Recommended Quiz</p>
            <h3 className="text-base font-extrabold text-[var(--lm-text)] mb-4 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              AI-Generated Quiz
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="text-center bg-[var(--lm-surface)] rounded-2xl py-3">
                <p className="text-2xl font-extrabold" style={{ color: PRP, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>10</p>
                <p className="text-[10px] text-[var(--lm-text-faint)] font-medium">Questions</p>
              </div>
              <div className="text-center bg-[#EEF2FF] rounded-2xl py-3">
                <p className="text-2xl font-extrabold text-[#4F46E5]" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>82%</p>
                <p className="text-[10px] text-[var(--lm-text-faint)] font-medium">Est. Score</p>
              </div>
            </div>
            <div className="mt-auto">
              <button className="w-full flex items-center justify-center gap-2 text-[#4F46E5] text-sm font-bold py-2.5 rounded-xl border-2 border-[#4F46E5] hover:bg-[#EEF2FF] transition-colors">
                Generate Quiz <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* 3 – Flashcards */}
          <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] flex items-center justify-center">
                <Zap size={20} className="text-[#F59E0B]" />
              </div>
              <span className="text-[10px] font-bold bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded-full">Ready</span>
            </div>
            <p className="text-[9px] font-bold text-[var(--lm-text-faint)] uppercase tracking-widest mb-1">Flashcards Ready</p>
            <h3 className="text-base font-extrabold text-[var(--lm-text)] mb-1 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              AI-Generated Flashcards
            </h3>
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-5xl font-extrabold text-[#F59E0B]"
                style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>42</span>
              <span className="text-sm text-[var(--lm-text-faint)] font-medium">cards</span>
            </div>
            <p className="text-xs text-[var(--lm-text-faint)] mb-4">Covering Research Methods &amp; Referencing</p>
            <div className="mt-auto">
              <button className="w-full flex items-center justify-center gap-2 text-white text-sm font-bold py-2.5 rounded-xl transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#F59E0B,#D97706)" }}>
                Practice Flashcards <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* 4 – Weak Skills */}
          <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5 flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FEF2F2] flex items-center justify-center">
                <Target size={20} className="text-[#EF4444]" />
              </div>
              <span className="text-[10px] font-bold bg-[#FEF2F2] text-[#DC2626] px-2.5 py-1 rounded-full">Needs Focus</span>
            </div>
            <p className="text-[9px] font-bold text-[var(--lm-text-faint)] uppercase tracking-widest mb-3">Weak Skills</p>
            <div className="space-y-4 flex-1">
              {weakSkills.map(({ name, pct, color }) => (
                <div key={name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-semibold text-[var(--lm-text)]">{name}</span>
                    <span className="text-sm font-extrabold" style={{ color }}>{pct}%</span>
                  </div>
                  <div className="h-2.5 bg-[var(--lm-surface)] rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--lm-border)]">
              <button className="w-full flex items-center justify-center gap-2 text-[#DC2626] text-xs font-bold py-2 rounded-xl border border-[#FECACA] hover:bg-[#FEF2F2] transition-colors">
                View All Skills <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Weekly AI Study Schedule */}
        <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[var(--lm-surface)] flex items-center justify-center">
              <Calendar size={17} style={{ color: PRP }} />
            </div>
            <div className="flex-1">
              <h3 className="font-extrabold text-[var(--lm-text)] text-sm"
                style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                Weekly AI Study Schedule
              </h3>
              <p className="text-[10px] text-[var(--lm-text-faint)]">Personalised by LearnMate AI based on your weak areas</p>
            </div>
            <span className="text-[10px] font-bold bg-[var(--lm-surface)] text-[#7C3AED] px-3 py-1.5 rounded-full">
              AI Generated
            </span>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {schedule.map(({ day, full, task, color }) => (
              <div key={day}
                className="group text-center rounded-2xl p-4 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: color + "12", border: `1.5px solid ${color}25` }}>
                <div className="w-10 h-10 rounded-2xl mx-auto mb-2.5 flex items-center justify-center text-white text-sm font-extrabold shadow-sm"
                  style={{ backgroundColor: color, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                  {day[0]}
                </div>
                <p className="text-xs font-bold text-[var(--lm-text)] mb-1">{full}</p>
                <p className="text-[10px] leading-tight font-medium" style={{ color }}>{task}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right sidebar ─────────────────────────────────────────────── */}
      <div className="w-72 flex-shrink-0 space-y-4">

        {/* Today's Goal */}
        <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-[var(--lm-surface)] flex items-center justify-center">
              <Target size={15} style={{ color: PRP }} />
            </div>
            <h3 className="font-bold text-[var(--lm-text)] text-sm">{"Today's Goal"}</h3>
          </div>
          <div className="flex items-center gap-4 mb-3">
            {/* Small donut */}
            <div className="relative flex-shrink-0" style={{ width: 68, height: 68 }}>
              <svg className="w-full h-full -rotate-90" viewBox="0 0 68 68">
                <circle cx="34" cy="34" r="26" fill="none" stroke={PRPM} strokeWidth="7" />
                <circle cx="34" cy="34" r="26" fill="none" stroke={PRP} strokeWidth="7"
                  strokeDasharray={goalCirc} strokeDashoffset={goalOffset} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-extrabold" style={{ color: PRP }}>70%</span>
              </div>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[var(--lm-text)]"
                style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>2.5h</p>
              <p className="text-xs text-[var(--lm-text-faint)]">of 4h goal today</p>
            </div>
          </div>
          <div className="h-2 bg-[var(--lm-surface)] rounded-full overflow-hidden">
            <div className="h-full rounded-full"
              style={{ width: "70%", background: `linear-gradient(90deg,${IND},${PRP})` }} />
          </div>
          <p className="text-[10px] text-[var(--lm-text-faint)] mt-1.5">1.5h remaining to hit your daily goal</p>
        </div>

        {/* Study Time Remaining */}
        <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] flex items-center justify-center">
              <Clock size={15} className="text-[#4F46E5]" />
            </div>
            <h3 className="font-bold text-[var(--lm-text)] text-sm">Study Time Remaining</h3>
          </div>
          <p className="text-3xl font-extrabold text-[var(--lm-text)] mb-0.5"
            style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
            1h 30m
          </p>
          <p className="text-xs text-[var(--lm-text-faint)] mb-3">Until your session ends</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center bg-[var(--lm-surface)] rounded-xl py-2.5">
              <p className="text-sm font-extrabold" style={{ color: PRP }}>25</p>
              <p className="text-[10px] text-[var(--lm-text-faint)]">Sessions</p>
            </div>
            <div className="text-center bg-[#EEF2FF] rounded-xl py-2.5">
              <p className="text-sm font-extrabold text-[#4F46E5]">4.2h</p>
              <p className="text-[10px] text-[var(--lm-text-faint)]">Today Total</p>
            </div>
          </div>
        </div>

        {/* Study Streak */}
        <div className="rounded-[20px] p-5 shadow-md overflow-hidden relative"
          style={{ background: `linear-gradient(135deg,${IND} 0%,${PRP} 100%)` }}>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-[var(--lm-card-bg)]/5 rounded-full" />
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[var(--lm-card-bg)]/5 rounded-full" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Flame size={22} className="text-orange-300" />
              <h3 className="font-bold text-white text-sm">Study Streak</h3>
            </div>
            <div className="flex items-baseline gap-2 mb-1.5">
              <span className="text-5xl font-extrabold text-white"
                style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>14</span>
              <span className="text-indigo-200 text-sm pb-1">days</span>
            </div>
            <p className="text-indigo-200 text-xs mb-4">{"You're on fire! Keep it up 🔥"}</p>
            <div className="flex gap-1">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i}
                  className={`flex-1 rounded-full transition-all ${i < 5 ? "h-2 bg-[var(--lm-card-bg)]" : "h-1.5 bg-[var(--lm-card-bg)]/30"}`} />
              ))}
            </div>
            <p className="text-[10px] text-indigo-300 mt-1.5">Last 7 days activity</p>
          </div>
        </div>

        {/* Upcoming Assignments */}
        <div className="bg-[var(--lm-card-bg)] rounded-[20px] border border-[var(--lm-border)] shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-xl bg-[#FFFBEB] flex items-center justify-center">
              <AlertCircle size={15} className="text-[#F59E0B]" />
            </div>
            <h3 className="font-bold text-[var(--lm-text)] text-sm">Upcoming Assignments</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-[#FFF7ED] rounded-2xl p-3.5 border border-[#FDE68A]">
              <p className="text-[9px] font-bold text-[#92400E] uppercase tracking-wider mb-1">Research Methods</p>
              <p className="text-sm font-bold text-[var(--lm-text)] mb-2 leading-tight">Literature Review Draft</p>
              <div className="flex items-center gap-1.5 text-[11px] text-[#D97706] font-medium">
                <Calendar size={10} /><span>Due: Jun 28, 2026</span>
              </div>
            </div>
            <div className="bg-[var(--lm-surface)] rounded-2xl p-3.5 border border-[#EDE9FE]">
              <p className="text-[9px] font-bold uppercase tracking-wider mb-1" style={{ color: "#5B21B6" }}>
                Academic Writing
              </p>
              <p className="text-sm font-bold text-[var(--lm-text)] mb-2 leading-tight">Annotated Bibliography</p>
              <div className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: PRP }}>
                <Calendar size={10} /><span>Due: Jul 2, 2026</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

