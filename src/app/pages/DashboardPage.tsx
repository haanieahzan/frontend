import { BookOpen, Award, ChevronRight, ArrowRight, User, Plus, File, Clock, Flame, Trophy, Bot, CheckSquare } from "lucide-react";
import { PRP, PRPL, IND } from "@/app/lib/constants";
import { mockDocuments } from "@/app/lib/mockData";
import { Btn, TypeBadge, StatCard, DonutChart } from "@/app/components/shared";

// ─── Dashboard page ───────────────────────────────────────────────────────────

export default function DashboardPage({ setPage }: { setPage: (p: string) => void }) {
  const chatPreview = [
    { role: "user" as const, text: "Can you summarise Chapter 2?" },
    { role: "ai" as const, text: "Sure! Chapter 2 covers literature review methodology, including PRISMA guidelines and systematic search strategies..." },
  ];
  return (
    <div className="p-6 space-y-5">
      {/* Welcome + chips */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-[var(--lm-text)]" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Welcome back, Emma 👋</h2>
          <p className="text-sm text-[var(--lm-text-faint)]">Wednesday, 25 June 2026</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-[var(--lm-card-bg)] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2 shadow-sm">
            <BookOpen size={14} style={{ color: PRP }} />
            <span className="text-xs text-[var(--lm-text-muted)]">Courses:</span>
            <span className="text-sm font-bold" style={{ color: PRP }}>5</span>
          </div>
          <div className="flex items-center gap-2 bg-[var(--lm-card-bg)] border border-[rgba(109,40,217,0.12)] rounded-xl px-4 py-2 shadow-sm">
            <CheckSquare size={14} className="text-[#4F46E5]" />
            <span className="text-xs text-[var(--lm-text-muted)]">Assignments:</span>
            <span className="text-sm font-bold text-[#4F46E5]">6</span>
          </div>
        </div>
      </div>

      {/* Main grid: donut + docs + AI chat */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Study Progress card */}
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] shadow-sm p-6 flex flex-col items-center">
          <h3 className="font-bold text-[var(--lm-text)] text-sm self-start mb-4" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Study Progress</h3>
          <DonutChart pct={65} />
          <div className="grid grid-cols-2 gap-3 mt-5 w-full">
            <div className="text-center bg-[var(--lm-surface)] rounded-xl py-3 px-2">
              <p className="text-xs text-[var(--lm-text-faint)] mb-0.5">Daily Goal</p>
              <p className="text-lg font-extrabold" style={{ color: PRP }}>10/10</p>
              <p className="text-[10px] text-[#059669] font-semibold">Completed</p>
            </div>
            <div className="text-center bg-[#EEF2FF] rounded-xl py-3 px-2">
              <p className="text-xs text-[var(--lm-text-faint)] mb-0.5">Weekly</p>
              <p className="text-lg font-extrabold text-[#4F46E5]">6/7</p>
              <p className="text-[10px] text-[#F59E0B] font-semibold">1 remaining</p>
            </div>
          </div>
          <div className="mt-4 w-full space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-[var(--lm-text-faint)]">Study Streak</span>
              <span className="font-bold flex items-center gap-1"><Flame size={11} className="text-[#EF4444]" />14 days</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[var(--lm-text-faint)]">Avg. Score</span>
              <span className="font-bold text-[#059669]">88%</span>
            </div>
          </div>
        </div>

        {/* Recent docs + AI chat */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-[var(--lm-text)] text-sm" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>Recent Documents</h3>
              <button onClick={() => setPage("resources")} className="text-xs font-semibold flex items-center gap-1 hover:underline" style={{ color: PRP }}>
                View all <ChevronRight size={12} />
              </button>
            </div>
            <div className="space-y-2">
              {mockDocuments.slice(0, 4).map((doc) => (
                <div key={doc.id} onClick={() => setPage("resources")}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[var(--lm-surface)] cursor-pointer transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-[var(--lm-surface)] flex items-center justify-center flex-shrink-0 group-hover:bg-[#EDE9FE] transition-colors">
                    <File size={14} style={{ color: PRP }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[var(--lm-text)] truncate">{doc.name}</p>
                    <p className="text-[10px] text-[var(--lm-text-faint)]">{doc.size} · {doc.date}</p>
                  </div>
                  <TypeBadge type={doc.type} />
                </div>
              ))}
            </div>
          </div>

          {/* AI Chat preview */}
          <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                <Bot size={13} className="text-white" />
              </div>
              <h3 className="font-bold text-[var(--lm-text)] text-sm" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>AI Tutor Chat</h3>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
                <span className="text-[10px] text-[#059669] font-semibold">Online</span>
              </div>
            </div>
            <div className="space-y-2 mb-3">
              {chatPreview.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === "ai" ? "bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]" : "bg-[#E5E7EB]"}`}>
                    {m.role === "ai" ? <Bot size={10} className="text-white" /> : <User size={10} className="text-[var(--lm-text-muted)]" />}
                  </div>
                  <div className={`text-xs px-3 py-2 rounded-xl max-w-xs ${m.role === "ai" ? "bg-[var(--lm-surface)] text-[var(--lm-text)] rounded-tl-sm" : "text-white rounded-tr-sm"}`}
                    style={m.role === "user" ? { backgroundColor: PRP } : {}}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <Btn variant="gradient" size="sm" className="w-full justify-center" onClick={() => setPage("ai-tutor")}>
              Open AI Tutor <ArrowRight size={13} />
            </Btn>
          </div>
        </div>
      </div>

      {/* Stat cards row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Study Hours (Week)" value="31.2h" delta="+4.8h" icon={Clock} color={PRP} bg={PRPL} />
        <StatCard label="Courses Active" value="5" icon={BookOpen} color={IND} bg="#EEF2FF" />
        <StatCard label="Quiz Average" value="88%" delta="+6%" icon={Trophy} color="#059669" bg="#ECFDF5" />
        <StatCard label="Confidence Score" value="81%" delta="+3%" icon={Award} color="#F59E0B" bg="#FFFBEB" />
      </div>
    </div>
  );
}

