import { useState } from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { PRP, IND } from "@/app/lib/constants";
import { skillLabels } from "@/app/lib/mockData";

// ─── Skills page ──────────────────────────────────────────────────────────────

export default function SkillsPage() {
  const [skills, setSkills] = useState<Record<string, number>>({
    writing: 4, research: 4, referencing: 3, critical: 4,
    communication: 4, presentation: 3, time: 3, problem: 4, digital: 5,
  });
  const keys = Object.keys(skills);
  const radarData = skillLabels.map((label, i) => ({ skill: label.split(" ")[0], value: skills[keys[i]] * 20, fullMark: 100 }));
  const levelColors = ["", "#EF4444", "#F59E0B", "#14B8A6", IND, PRP];
  const levelLabels = ["", "Beginner", "Developing", "Proficient", "Advanced", "Expert"];

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-6 shadow-sm space-y-5">
          <div>
            <h3 className="font-bold text-[var(--lm-text)]">Rate Your Confidence</h3>
            <p className="text-sm text-[var(--lm-text-faint)] mt-0.5">Drag sliders to reflect your current skill level (1–5)</p>
          </div>
          {skillLabels.map((label, i) => {
            const key = keys[i];
            const val = skills[key];
            return (
              <div key={label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-[var(--lm-text)]">{label}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: levelColors[val] + "20", color: levelColors[val] }}>
                    {levelLabels[val]}
                  </span>
                </div>
                <input type="range" min={1} max={5} step={1} value={val}
                  onChange={(e) => setSkills({ ...skills, [key]: Number(e.target.value) })}
                  className="w-full cursor-pointer" style={{ accentColor: PRP }} title={`${label} skill level`} />
                <div className="flex justify-between text-[10px] text-[var(--lm-text-faint)] mt-0.5">
                  {["1", "2", "3", "4", "5"].map((n) => <span key={n}>{n}</span>)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="space-y-5">
          <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
            <h3 className="font-bold text-[var(--lm-text)] mb-3">Skills Radar</h3>
            <ResponsiveContainer width="100%" height={270}>
              <RadarChart data={radarData}>
                <PolarGrid key="pg" stroke="rgba(109,40,217,0.1)" />
                <PolarAngleAxis key="pa" dataKey="skill" tick={{ fontSize: 11, fill: "#6B7280" }} />
                <PolarRadiusAxis key="pr" domain={[0, 100]} tick={{ fontSize: 9, fill: "#9CA3AF" }} />
                <Radar key="rd" dataKey="value" stroke={PRP} fill={PRP} fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-[var(--lm-card-bg)] rounded-2xl border border-[var(--lm-border)] p-5 shadow-sm">
            <h3 className="font-bold text-[var(--lm-text)] mb-3">Confidence Breakdown</h3>
            <div className="space-y-2.5">
              {skillLabels.map((label, i) => {
                const val = skills[keys[i]];
                const pct = val * 20;
                return (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-xs text-[var(--lm-text-faint)] w-28 truncate">{label}</span>
                    <div className="flex-1 h-2 bg-[var(--lm-surface)] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: levelColors[val] }} />
                    </div>
                    <span className="text-xs font-bold w-8 text-right" style={{ color: levelColors[val] }}>{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

