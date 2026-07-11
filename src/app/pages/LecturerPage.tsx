import { Plus, AlertCircle, Flame, Trophy, Users, FileText } from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, ResponsiveContainer } from "recharts";
import { PRP, PRPL, IND } from "@/app/lib/constants";
import { Btn, Badge, StatCard } from "@/app/components/shared";

// ─── Lecturer Dashboard ───────────────────────────────────────────────────────

export default function LecturerPage() {
  const students = [
    { name: "Emma Thompson", id: "STU001", score: 88, streak: 14, docs: 23, status: "Active" },
    { name: "James Okafor",  id: "STU002", score: 76, streak: 7,  docs: 18, status: "Active" },
    { name: "Aisha Patel",   id: "STU003", score: 91, streak: 22, docs: 31, status: "Active" },
    { name: "Marcus Webb",   id: "STU004", score: 52, streak: 2,  docs: 8,  status: "At Risk" },
    { name: "Sophie Clarke", id: "STU005", score: 79, streak: 10, docs: 15, status: "Active" },
  ];
  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value="47" delta="+3" icon={Users} color={PRP} bg={PRPL} />
        <StatCard label="Avg. Quiz Score" value="79%" delta="+4%" icon={Trophy} color={IND} bg="#EEF2FF" />
        <StatCard label="Resources Uploaded" value="18" icon={FileText} color="#2563EB" bg="#EFF6FF" />
        <StatCard label="At-Risk Students" value="4" icon={AlertCircle} color="#EF4444" bg="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <h3 className="font-bold text-[var(--lm-text)] text-sm mb-4">Student Engagement</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={[{w:"Wk 1",a:34},{w:"Wk 2",a:38},{w:"Wk 3",a:41},{w:"Wk 4",a:39},{w:"Wk 5",a:44},{w:"Wk 6",a:47}]} barSize={22}>
              <CartesianGrid key="cg" strokeDasharray="3 3" stroke="rgba(109,40,217,0.06)" />
              <XAxis key="x" dataKey="w" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis key="y" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip key="tt" contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar key="bar" dataKey="a" fill={PRP} name="Active Students" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <h3 className="font-bold text-[var(--lm-text)] text-sm mb-4">Weak Topic Analysis</h3>
          <div className="space-y-3.5">
            {[
              { topic: "Referencing & Citations", affected: 12, sev: "High" },
              { topic: "Statistical Analysis",    affected: 9,  sev: "High" },
              { topic: "Academic Writing Style",  affected: 7,  sev: "Medium" },
              { topic: "Research Design",         affected: 5,  sev: "Low" },
            ].map(({ topic, affected, sev }) => (
              <div key={topic}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-[var(--lm-text)]">{topic}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--lm-text-faint)]">{affected} students</span>
                    <Badge color={sev === "High" ? "red" : sev === "Medium" ? "amber" : "green"}>{sev}</Badge>
                  </div>
                </div>
                <div className="h-2 bg-[var(--lm-surface)] rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(affected / 47) * 100}%`, backgroundColor: sev === "High" ? "#EF4444" : sev === "Medium" ? "#F59E0B" : "#10B981" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-[var(--lm-border)]">
          <h3 className="font-bold text-[var(--lm-text)] text-sm">Student Performance</h3>
          <Btn variant="gradient" size="sm"><Plus size={13} /> Add Student</Btn>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FAF8FF]">
              <tr>{["Student", "ID", "Avg. Score", "Streak", "Docs", "Status"].map((h) => <th key={h} className="text-left px-5 py-3 text-xs font-bold text-[var(--lm-text-faint)]">{h}</th>)}</tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-t border-[rgba(109,40,217,0.05)] hover:bg-[#FAF8FF] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white text-xs font-bold">
                        {s.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-sm font-semibold text-[var(--lm-text)]">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[var(--lm-text-faint)] font-mono">{s.id}</td>
                  <td className="px-5 py-3.5 text-sm font-bold" style={{ color: s.score >= 80 ? "#059669" : s.score >= 60 ? "#D97706" : "#DC2626" }}>{s.score}%</td>
                  <td className="px-5 py-3.5 text-sm text-[var(--lm-text-faint)]"><span className="flex items-center gap-1"><Flame size={12} className="text-[#EF4444]" />{s.streak}d</span></td>
                  <td className="px-5 py-3.5 text-sm text-[var(--lm-text-faint)]">{s.docs}</td>
                  <td className="px-5 py-3.5"><Badge color={s.status === "Active" ? "green" : "red"}>{s.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

