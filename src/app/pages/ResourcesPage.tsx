import { useState, useRef, useEffect } from "react";
import { ChevronDown, User, Search, Send, Paperclip, File, Bot } from "lucide-react";
import { PRP } from "@/app/lib/constants";
import { chapterResources } from "@/app/lib/mockData";
import { Btn, TypeBadge } from "@/app/components/shared";

// ─── Resources page ───────────────────────────────────────────────────────────

export default function ResourcesPage() {
  const [openCh, setOpenCh] = useState<number[]>([1, 2]);
  const [selRes, setSelRes] = useState<number | null>(1);
  const [msgs, setMsgs] = useState<{ id: number; role: "ai" | "user"; text: string }[]>([
    { id: 1, role: "ai", text: "Hello! I have access to all your course resources. Select a document from the chapter list and I can explain, summarise, or quiz you on it." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const toggleCh = (id: number) => setOpenCh((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), role: "user" as const, text: input };
    setMsgs((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { id: Date.now() + 1, role: "ai" as const, text: "Based on the selected resource: The literature review process involves systematic identification, screening, and synthesis of existing research. The PRISMA framework ensures transparency and reproducibility." }]);
      setTyping(false);
    }, 1300);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  return (
    <div className="flex h-full">
      {/* Chapter tree */}
      <div className="w-72 border-r border-[var(--lm-border)] bg-[var(--lm-card-bg)] flex flex-col flex-shrink-0">
        <div className="p-4 border-b border-[var(--lm-border)]">
          <h3 className="text-sm font-bold text-[var(--lm-text)]">Chapter &amp; Resource Type</h3>
          <div className="relative mt-2">
            <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--lm-text-faint)]" />
            <input placeholder="Search resources…" className="w-full bg-[var(--lm-surface)] rounded-lg pl-7 pr-3 py-1.5 text-xs outline-none text-[var(--lm-text)] placeholder:text-[var(--lm-text-faint)]" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {chapterResources.map((ch) => {
            const isOpen = openCh.includes(ch.id);
            return (
              <div key={ch.id}>
                <button onClick={() => toggleCh(ch.id)}
                  className="w-full flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-[var(--lm-surface)] text-left transition-colors">
                  <ChevronDown size={13} className={`text-[var(--lm-text-faint)] transition-transform flex-shrink-0 ${isOpen ? "" : "-rotate-90"}`} />
                  <span className="text-xs font-bold text-[var(--lm-text)] leading-tight">{ch.title}</span>
                </button>
                {isOpen && (
                  <div className="ml-4 space-y-0.5 mb-1">
                    {ch.resources.map((res) => (
                      <button key={res.id} onClick={() => setSelRes(res.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-colors ${selRes === res.id ? "bg-[var(--lm-surface)] text-[#7C3AED]" : "hover:bg-[#FAFAFA] text-[var(--lm-text-muted)]"}`}>
                        <File size={12} className="flex-shrink-0" />
                        <span className="text-xs truncate font-medium">{res.name}</span>
                        <TypeBadge type={res.type} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="p-3 border-t border-[var(--lm-border)]">
          <Btn variant="gradient" size="sm" className="w-full justify-center"><File size={12} /> Upload Resource</Btn>
        </div>
      </div>

      {/* AI Interface */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-5 py-3 border-b border-[var(--lm-border)] bg-[var(--lm-card-bg)] flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
            <Bot size={13} className="text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[var(--lm-text)]">AI Interface</h3>
            <p className="text-[10px] text-[var(--lm-text-faint)]">{selRes ? `Discussing: ${chapterResources.flatMap((c) => c.resources).find((r) => r.id === selRes)?.name}` : "Select a resource to begin"}</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
            <span className="text-[10px] text-[#059669] font-semibold">AI Online</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FAF8FF]">
          {msgs.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.role === "ai" ? "bg-gradient-to-br from-[#4F46E5] to-[#7C3AED]" : "bg-[#E5E7EB]"}`}>
                {m.role === "ai" ? <Bot size={12} className="text-white" /> : <User size={12} className="text-[var(--lm-text-muted)]" />}
              </div>
              <div className={`max-w-lg px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${m.role === "ai" ? "bg-[var(--lm-card-bg)] text-[var(--lm-text)] border border-[var(--lm-border)] rounded-tl-sm" : "text-white rounded-tr-sm"}`}
                style={m.role === "user" ? { backgroundColor: PRP } : {}}>
                {m.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center">
                <Bot size={12} className="text-white" />
              </div>
              <div className="bg-[var(--lm-card-bg)] border border-[var(--lm-border)] rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center shadow-sm">
                {[0, 1, 2].map((i) => <span key={i} className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: PRP, animationDelay: `${i * 0.15}s` }} />)}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="p-4 border-t border-[var(--lm-border)] bg-[var(--lm-card-bg)]">
          <div className="flex items-center gap-2 bg-[#FAF8FF] border border-[rgba(109,40,217,0.12)] rounded-xl px-3 py-2">
            <button type="button" aria-label="Attach file" title="Attach file" className="text-[var(--lm-text-faint)] hover:text-[#7C3AED] transition-colors"><Paperclip size={16} /></button>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }}
              placeholder="Ask anything about the selected resource…"
              className="flex-1 bg-transparent text-sm text-[var(--lm-text)] placeholder:text-[var(--lm-text-faint)] outline-none" />
            <button type="button" onClick={send} disabled={!input.trim()} aria-label="Send message" title="Send message" className="w-8 h-8 rounded-lg flex items-center justify-center text-white transition-opacity disabled:opacity-40" style={{ backgroundColor: PRP }}>
              <Send size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

