"use client";
import React from "react";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";

const skills = [
  { name: "Python", pct: 65, videos: 12, hours: 8.5, color: "#22c55e", icon: "🐍" },
  { name: "Prompt Engineering", pct: 82, videos: 8, hours: 4.2, color: "#a855f7", icon: "💬" },
  { name: "LLM", pct: 45, videos: 6, hours: 6.0, color: "#3b82f6", icon: "🧠" },
  { name: "RAG", pct: 30, videos: 3, hours: 2.5, color: "#eab308", icon: "📚" },
  { name: "MCP", pct: 10, videos: 1, hours: 0.5, color: "#ec4899", icon: "🔌" },
  { name: "Agent", pct: 20, videos: 2, hours: 1.5, color: "#f97316", icon: "⚡" },
  { name: "Composition", pct: 50, videos: 3, hours: 2.0, color: "#3b82f6", icon: "🎨" },
  { name: "Lighting", pct: 20, videos: 1, hours: 1.0, color: "#eab308", icon: "💡" },
];

const monthlyData = [
  { month: "Feb", hours: 12, videos: 8 },
  { month: "Mar", hours: 18, videos: 12 },
  { month: "Apr", hours: 25, videos: 15 },
  { month: "May", hours: 30, videos: 18 },
  { month: "Jun", hours: 22, videos: 14 },
  { month: "Jul", hours: 28, videos: 16 },
];

export default function ProgressPage() {
  const totalHours = skills.reduce((s, sk) => s + sk.hours, 0);
  const totalVideos = skills.reduce((s, sk) => s + sk.videos, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card glass>
          <p className="text-sm text-surface-400">Total Learning</p>
          <p className="text-2xl font-bold text-surface-100 mt-1">{totalHours}h <span className="text-sm font-normal text-surface-500">{totalVideos} videos</span></p>
        </Card>
        <Card glass>
          <p className="text-sm text-surface-400">Skills Active</p>
          <p className="text-2xl font-bold text-surface-100 mt-1">{skills.length}</p>
        </Card>
        <Card glass>
          <p className="text-sm text-surface-400">Average Progress</p>
          <p className="text-2xl font-bold text-surface-100 mt-1">{Math.round(skills.reduce((s, sk) => s + sk.pct, 0) / skills.length)}%</p>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Skill Progress */}
        <Card>
          <h3 className="text-base font-semibold text-surface-100 mb-4">Skill Progress</h3>
          <div className="space-y-5">
            {skills.map(s => (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span>{s.icon}</span>
                    <span className="text-sm font-medium text-surface-200">{s.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-mono text-surface-300">{s.pct}%</span>
                    <span className="text-xs text-surface-500 ml-2">{s.hours}h / {s.videos}v</span>
                  </div>
                </div>
                <ProgressBar value={s.pct} color={s.color} />
              </div>
            ))}
          </div>
        </Card>

        {/* Monthly Trend */}
        <Card>
          <h3 className="text-base font-semibold text-surface-100 mb-4">Monthly Learning</h3>
          <div className="space-y-4">
            {monthlyData.map(m => (
              <div key={m.month}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-surface-300">{m.month}</span>
                  <span className="text-xs text-surface-500">{m.hours}h / {m.videos}v</span>
                </div>
                <div className="flex gap-1">
                  <div className="flex-1 progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${(m.hours / 30) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Learning Calendar Heatmap */}
      <Card>
        <h3 className="text-base font-semibold text-surface-100 mb-4">Learning Activity</h3>
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: 91 }, (_, i) => {
            const levels = ["bg-surface-800", "bg-green-900/30", "bg-green-700/50", "bg-green-600/70", "bg-green-500"];
            const level = Math.random() > 0.3 ? Math.floor(Math.random() * 5) : 0;
            return <div key={i} className={`heatmap-cell ${levels[level]}`} title={`Day ${i + 1}: ${level * 25}%`} />;
          })}
        </div>
        <div className="flex items-center justify-end gap-2 mt-3 text-xs text-surface-500">
          <span>Less</span>
          {["bg-surface-800", "bg-green-900/30", "bg-green-700/50", "bg-green-600/70", "bg-green-500"].map((c, i) => (
            <div key={i} className={`heatmap-cell ${c}`} />
          ))}
          <span>More</span>
        </div>
      </Card>
    </div>
  );
}
