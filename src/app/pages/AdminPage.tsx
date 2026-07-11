import { User, Plus, MoreHorizontal, Bot, Cpu, Database, Server, UserCheck, Users, FileText, Filter } from "lucide-react";
import { XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area, ResponsiveContainer } from "recharts";
import { PRP, PRPL, IND } from "@/app/lib/constants";
import { adminUsers } from "@/app/lib/mockData";
import { Btn, Badge, StatCard } from "@/app/components/shared";

// ─── Admin Dashboard ──────────────────────────────────────────────────────────

// Defined outside render to avoid IIFE pattern that caused runtime crash
const SYS_ITEMS: { label: string; icon: React.ElementType; ok: boolean }[] = [
  { label: "Web Servers", icon: Server,   ok: true },
  { label: "Database",    icon: Database, ok: true },
  { label: "AI Engine",   icon: Cpu,      ok: true },
];

export default function AdminPage() {
  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Users"     value="12,847" delta="+312"  icon={Users}     color={PRP}      bg={PRPL} />
        <StatCard label="Active Students" value="9,203"  delta="+178"  icon={UserCheck} color={IND}      bg="#EEF2FF" />
        <StatCard label="Total Documents" value="248K"   delta="+4.2K" icon={FileText}  color="#2563EB"  bg="#EFF6FF" />
        <StatCard label="AI Queries Today" value="84,271" delta="+12%" icon={Bot}       color="#F59E0B"  bg="#FFFBEB" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <h3 className="font-bold text-[var(--lm-text)] text-sm mb-4">AI Usage — Last 30 Days</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={[{day:"Jun 1",q:62000},{day:"Jun 8",q:71000},{day:"Jun 15",q:68000},{day:"Jun 22",q:79000},{day:"Jun 25",q:84271}]}>
              <defs>
                <linearGradient id="aiGr" x1="0" y1="0" x2="0" y2="1">
                  <stop key="s1" offset="5%" stopColor={PRP} stopOpacity={0.2} />
                  <stop key="s2" offset="95%" stopColor={PRP} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid key="cg" strokeDasharray="3 3" stroke="rgba(109,40,217,0.05)" />
              <XAxis key="x" dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis key="y" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip key="tt" contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Area key="area" type="monotone" dataKey="q" stroke={PRP} strokeWidth={2} fill="url(#aiGr)" name="Queries" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[var(--lm-text)] text-sm">System Health</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs text-[#059669] font-semibold">All Operational</span>
            </div>
          </div>
          <div className="space-y-3 mb-4">
            {[
              ["API Response Time", "142ms",        true],
              ["AI Service Uptime", "99.97%",       true],
              ["Storage Used",      "1.2 TB / 5 TB", true],
              ["Active Sessions",   "1,247",         true],
              ["Error Rate",        "0.03%",          true],
              ["Queue Depth",       "14 jobs",        false],
            ].map(([label, value, ok]) => (
              <div key={String(label)} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${ok ? "bg-[#10B981]" : "bg-[#F59E0B]"}`} />
                  <span className="text-sm text-[var(--lm-text)]">{label}</span>
                </div>
                <span className={`text-sm font-bold font-mono ${ok ? "text-[#059669]" : "text-[#D97706]"}`}>{value}</span>
              </div>
            ))}
          </div>
          {/* System items — using pre-typed array to avoid runtime crash */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[var(--lm-border)]">
            {SYS_ITEMS.map(({ label, icon: Icon, ok }) => (
              <div key={label} className="bg-[#FAF8FF] rounded-xl p-3 text-center">
                <Icon size={18} className={`mx-auto mb-1 ${ok ? "text-[#10B981]" : "text-[#EF4444]"}`} />
                <p className="text-[10px] text-[var(--lm-text-faint)]">{label}</p>
                <p className={`text-[10px] font-bold ${ok ? "text-[#059669]" : "text-[#DC2626]"}`}>{ok ? "Online" : "Offline"}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-[var(--lm-border)]">
          <h3 className="font-bold text-[var(--lm-text)] text-sm">User Management</h3>
          <div className="flex gap-2">
            <Btn variant="ghost" size="sm"><Filter size={13} /> Filter</Btn>
            <Btn variant="gradient" size="sm"><Plus size={13} /> Add User</Btn>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FAF8FF]">
              <tr>{["User", "ID", "Email", "Role", "Joined", "Last Active", "Status", ""].map((h) => <th key={h} className="text-left px-5 py-3 text-xs font-bold text-[var(--lm-text-faint)]">{h}</th>)}</tr>
            </thead>
            <tbody>
              {adminUsers.map((u) => (
                <tr key={u.id} className="border-t border-[rgba(109,40,217,0.05)] hover:bg-[#FAF8FF] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white text-xs font-bold">
                        {u.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <span className="text-sm font-semibold text-[var(--lm-text)]">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[var(--lm-text-faint)] font-mono">{u.id}</td>
                  <td className="px-5 py-3.5 text-sm text-[var(--lm-text-faint)]">{u.email}</td>
                  <td className="px-5 py-3.5"><Badge color={u.role === "Admin" ? "purple" : u.role === "Lecturer" ? "indigo" : "blue"}>{u.role}</Badge></td>
                  <td className="px-5 py-3.5 text-sm text-[var(--lm-text-faint)]">{u.joined}</td>
                  <td className="px-5 py-3.5 text-sm text-[var(--lm-text-faint)]">{u.activity}</td>
                  <td className="px-5 py-3.5"><Badge color={u.status === "Active" ? "green" : "gray"}>{u.status}</Badge></td>
                  <td className="px-5 py-3.5">
                    <button type="button" aria-label="More options" title="More options" className="text-[var(--lm-text-faint)] hover:text-[var(--lm-text)]">
                      <MoreHorizontal size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

