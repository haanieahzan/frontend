import { useState } from "react";
import { User, Search, Plus, Clock, Filter } from "lucide-react";
import { PRP } from "@/app/lib/constants";
import { coursesData } from "@/app/lib/mockData";
import { Btn } from "@/app/components/shared";

// ─── Courses page ─────────────────────────────────────────────────────────────

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const filtered = coursesData.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[var(--lm-text)]" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>My Courses</h2>
          <p className="text-sm text-[var(--lm-text-faint)]">{coursesData.length} enrolled courses</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--lm-text-faint)]" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses…"
              className="bg-[var(--lm-card-bg)] border border-[rgba(109,40,217,0.12)] rounded-xl pl-8 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#7C3AED]/20 w-48 text-[var(--lm-text)]" />
          </div>
          <Btn variant="ghost" size="sm"><Filter size={13} /> Filter</Btn>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((course) => (
          <div key={course.id} className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
            <div className="h-1.5 rounded-full mb-4" style={{ backgroundColor: course.color }} />
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs font-mono font-bold text-[var(--lm-text-faint)] mb-1">{course.code}</p>
                <h3 className="font-bold text-[var(--lm-text)] text-base leading-tight" style={{ fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{course.title}</h3>
              </div>
              <span className="text-2xl font-extrabold" style={{ color: course.color }}>{course.progress}%</span>
            </div>
            <p className="text-xs text-[var(--lm-text-faint)] mb-4 flex items-center gap-1.5"><User size={11} />{course.instructor}</p>
            <div className="mb-4">
              <div className="flex justify-between text-xs text-[var(--lm-text-faint)] mb-1.5">
                <span>Progress</span><span>{course.progress}%</span>
              </div>
              <div className="h-2 bg-[var(--lm-surface)] rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${course.progress}%`, backgroundColor: course.color }} />
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[rgba(109,40,217,0.06)]">
              <span className="text-xs text-[var(--lm-text-faint)] flex items-center gap-1"><Clock size={11} />{course.sessions} sessions</span>
              <Btn variant="outline" size="sm">Continue</Btn>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <p className="text-xs text-[var(--lm-text-faint)] font-medium mb-2">Overall Progress</p>
          <p className="text-3xl font-extrabold" style={{ color: PRP }}>
            {Math.round(coursesData.reduce((s, c) => s + c.progress, 0) / coursesData.length)}%
          </p>
          <p className="text-xs text-[#059669] mt-1 font-medium">+8% this month</p>
        </div>
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <p className="text-xs text-[var(--lm-text-faint)] font-medium mb-2">Total Study Sessions</p>
          <p className="text-3xl font-extrabold text-[var(--lm-text)]">{coursesData.reduce((s, c) => s + c.sessions, 0)}</p>
          <p className="text-xs text-[var(--lm-text-faint)] mt-1">across all courses</p>
        </div>
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <p className="text-xs text-[var(--lm-text-faint)] font-medium mb-2">Highest Progress</p>
          <p className="text-base font-bold text-[var(--lm-text)]">{coursesData.reduce((a, b) => a.progress > b.progress ? a : b).title}</p>
          <p className="text-xs font-bold mt-1" style={{ color: PRP }}>{coursesData.reduce((a, b) => a.progress > b.progress ? a : b).progress}% Complete</p>
        </div>
      </div>
    </div>
  );
}

