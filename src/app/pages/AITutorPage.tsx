import { useState, useRef, useEffect } from "react";
import { User, Plus, Send, Paperclip, File, Bot } from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, ResponsiveContainer } from "recharts";
import { PRP } from "@/app/lib/constants";
import { quizTrendData, mockDocuments, aiSuggestions } from "@/app/lib/mockData";
import { Btn } from "@/app/components/shared";

// ─── AI Tutor page ────────────────────────────────────────────────────────────

type AiMsg = { id: number; role: "user" | "ai"; text: string; chart?: boolean };

export default function AITutorPage() {
  const [msgs, setMsgs] = useState<AiMsg[]>([
    { id: 1, role: "ai", text: "Hello! I am your LearnMate AI Tutor. I have access to all your uploaded course materials. What would you like to study today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const history = ["Summarised Research Methods PDF", "Explained qualitative vs quantitative", "Generated quiz on referencing", "APA vs MLA citation styles"];
  const bottomRef = useRef<HTMLDivElement>(null);
  const replyIdx = useRef(0);

  const mockReplies: AiMsg[] = [
    { id: 0, role: "ai", text: "Based on your Research Methods materials: **Quantitative** research uses numerical data and statistical analysis to test hypotheses. **Qualitative** research focuses on interpretive, non-numerical data. Mixed methods combines both for a richer perspective.\n\nSource: Research Methods Lecture 4.pdf, p.12" },
    { id: 0, role: "ai", text: "Here is a breakdown of your quiz performance over the past 7 weeks:", chart: true },
    { id: 0, role: "ai", text: "The PRISMA framework outlines 27 items across four phases: Identification, Screening, Eligibility, and Inclusion. Your Literature Review Guidelines document covers all four phases on pages 3–8." },
  ];

  const send = () => {
    if (!input.trim()) return;
    setMsgs((m) => [...m, { id: Date.now(), role: "user", text: input }]);
    setInput("");
    setTyping(true);
    const reply = mockReplies[replyIdx.current % mockReplies.length];
    replyIdx.current += 1;
    setTimeout(() => {
      setMsgs((m) => [...m, { ...reply, id: Date.now() + 1 }]);
      setTyping(false);
    }, 1400);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  return (
    <div className="flex h-full">
      <div className="w-56 border-r border-[var(--lm-border)] bg-[var(--lm-card-bg)] flex flex-col flex-shrink-0">
        <div className="p-3 border-b border-[var(--lm-border)]">
          <Btn variant="gradient" size="sm" className="w-full justify-center"><Plus size={13} /> New Chat</Btn>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {history.map((h, i) => (
            <div key={i} className={`px-3 py-2 rounded-xl cursor-pointer hover:bg-[var(--lm-surface)] transition-colors ${i === 0 ? "bg-[var(--lm-surface)]" : ""}`}>
              <p className="text-xs font-semibold text-[var(--lm-text)] truncate">{h}</p>
            </div>
          ))}
        </div>
        <div className="p-3 border-t border-[var(--lm-border)]">
          <p className="text-[10px] font-bold text-[var(--lm-text-faint)] uppercase tracking-wider mb-2">Active Docs</p>
          {mockDocuments.slice(0, 3).map((d) => (
            <div key={d.id} className="flex items-center gap-2 py-1">
              <File size={10} className="text-[var(--lm-text-faint)] flex-shrink-0" />
              <span className="text-[10px] text-[var(--lm-text-muted)] truncate">{d.name.split(".")[0]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        {msgs.length <= 1 && (
          <div className="p-4 border-b border-[var(--lm-border)] bg-[var(--lm-card-bg)]">
            <p className="text-xs font-bold text-[var(--lm-text-faint)] uppercase tracking-wider mb-2">Suggested prompts</p>
            <div className="flex flex-wrap gap-2">
              {aiSuggestions.map((s) => (
                <button key={s} onClick={() => setInput(s)}
                  className="text-xs bg-[var(--lm-surface)] hover:bg-[#EDE9FE] text-[#7C3AED] px-3 py-1.5 rounded-xl transition-colors border border-[var(--lm-border)] font-medium">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAF8FF]">
          {msgs.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === "ai" ? "bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]" : "bg-[#E5E7EB]"}`}>
                {m.role === "ai" ? <Bot size={14} className="text-white" /> : <User size={14} className="text-[var(--lm-text-muted)]" />}
              </div>
              <div className={`max-w-xl flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${m.role === "ai" ? "bg-[var(--lm-card-bg)] text-[var(--lm-text)] border border-[var(--lm-border)] rounded-tl-sm" : "text-white rounded-tr-sm"}`}
                  style={m.role === "user" ? { backgroundColor: PRP } : {}}>
                  {m.text.split("**").map((part, i) => i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>)}
                </div>
                {m.chart && (
                  <div className="mt-2 bg-[var(--lm-card-bg)] border border-[var(--lm-border)] rounded-2xl p-4 shadow-sm w-72">
                    <p className="text-xs font-bold text-[var(--lm-text)] mb-3">Quiz Performance — Last 7 Weeks</p>
                    <ResponsiveContainer width="100%" height={120}>
                      <BarChart data={quizTrendData} barSize={16}>
                        <CartesianGrid key="cg" strokeDasharray="3 3" stroke="rgba(109,40,217,0.06)" />
                        <XAxis key="x" dataKey="week" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                        <YAxis key="y" domain={[50, 100]} tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                        <Tooltip key="tt" contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                        <Bar key="bar" dataKey="score" fill={PRP} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                <Bot size={14} className="text-white" />
              </div>
              <div className="bg-[var(--lm-card-bg)] border border-[var(--lm-border)] rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 shadow-sm">
                {[0, 1, 2].map((i) => <span key={i} className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: PRP, animationDelay: `${i * 0.15}s` }} />)}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="p-4 border-t border-[var(--lm-border)] bg-[var(--lm-card-bg)]">
          <div className="flex items-center gap-2 bg-[#FAF8FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-3 py-2">
            <button type="button" aria-label="Attach file" title="Attach file" className="text-[var(--lm-text-faint)] hover:text-[#7C3AED] transition-colors">
              <Paperclip size={17} />
            </button>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }}
              placeholder="Ask your AI tutor anything about your study materials…"
              className="flex-1 bg-transparent text-sm text-[var(--lm-text)] placeholder:text-[var(--lm-text-faint)] outline-none" />
            <button type="button" onClick={send} disabled={!input.trim()} aria-label="Send message" title="Send message" className="w-8 h-8 rounded-lg flex items-center justify-center text-white transition-opacity disabled:opacity-40" style={{ backgroundColor: PRP }}>
              <Send size={15} />
            </button>
          </div>
          <p className="text-center text-[10px] text-[var(--lm-text-faint)] mt-2">LearnMate AI cites your uploaded documents. Verify important information independently.</p>
        </div>
      </div>
    </div>
  );
}

