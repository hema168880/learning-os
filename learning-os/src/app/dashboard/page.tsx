"use client";
import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";

// Mock data for demo
const stats = [
  { label: "Today's Learning", value: "45 min", change: "+12%", icon: "📖", color: "from-brand-500 to-purple-500" },
  { label: "Videos Collected", value: "128", change: "+5", icon: "🎬", color: "from-green-500 to-emerald-500" },
  { label: "Courses Active", value: "3", change: "", icon: "📚", color: "from-blue-500 to-cyan-500" },
  { label: "Streak", value: "42 days", change: "🔥", icon: "⚡", color: "from-orange-500 to-red-500" },
];

const skillProgress = [
  { name: "Python", pct: 65, color: "#22c55e", icon: "🐍" },
  { name: "Prompt Engineering", pct: 82, color: "#a855f7", icon: "💬" },
  { name: "LLM", pct: 45, color: "#3b82f6", icon: "🧠" },
  { name: "RAG", pct: 30, color: "#eab308", icon: "📚" },
  { name: "Agent", pct: 20, color: "#f97316", icon: "⚡" },
];

const recentVideos = [
  { title: "Understanding Transformer Architecture", platform: "YouTube", duration: "24:15", status: "analyzed" },
  { title: "Python Async/Await Deep Dive", platform: "Bilibili", duration: "18:30", status: "analyzed" },
  { title: "Building RAG Pipelines", platform: "YouTube", duration: "35:00", status: "pending" },
];

const aiRecommendations = [
  { title: "Master AI Agent Development", desc: "5 videos • ~3 hours", videos: "Python → LLM → Agent" },
  { title: "Prompt Engineering Fundamentals", desc: "4 videos • ~2 hours", videos: "Basic → Advanced" },
];

const weekData = [15, 30, 45, 20, 60, 35, 45];

export default function DashboardPage() {
  const [importOpen, setImportOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top: Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <Card key={i}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-surface-400">{s.label}</p>
                <p className="text-2xl font-bold text-surface-100 mt-1">{s.value}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-lg`}>{s.icon}</div>
            </div>
            {s.change && <p className="text-xs text-surface-500 mt-2">{s.change}</p>}
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Today's Learning */}
        <div className="col-span-2 space-y-4">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-surface-100">Today's Learning</h3>
              <Button size="sm" variant="secondary" onClick={() => setImportOpen(true)}>
                + Import Video
              </Button>
            </div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-3xl font-bold text-surface-100">45<small className="text-lg text-surface-400">min</small></p>
                <p className="text-xs text-surface-500 mt-1">Goal: 60 min</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-surface-300 font-medium">75% Complete</p>
                <div className="progress-bar w-32 mt-2">
                  <div className="progress-bar-fill" style={{ width: "75%" }} />
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Badge variant="success">Python</Badge>
              <Badge variant="info">AI</Badge>
              <Badge variant="warning">Focus</Badge>
            </div>
          </Card>

          {/* Recent Videos */}
          <Card>
            <h3 className="text-base font-semibold text-surface-100 mb-4">Recent Imports</h3>
            <div className="space-y-3">
              {recentVideos.map((v, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-surface-800/30 hover:bg-surface-800/50 transition-colors cursor-pointer">
                  <div className="w-12 h-9 rounded-lg bg-surface-700 flex items-center justify-center text-xs text-surface-400">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-200 truncate">{v.title}</p>
                    <p className="text-xs text-surface-500">{v.platform} • {v.duration}</p>
                  </div>
                  <Badge variant={v.status === "analyzed" ? "success" : "warning"}>{v.status}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Skill Progress */}
          <Card>
            <h3 className="text-base font-semibold text-surface-100 mb-4">Skill Progress</h3>
            <div className="space-y-4">
              {skillProgress.map((s, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span>{s.icon}</span>
                      <span className="text-sm text-surface-300">{s.name}</span>
                    </div>
                    <span className="text-xs font-mono text-surface-500">{s.pct}%</span>
                  </div>
                  <ProgressBar value={s.pct} color={s.color} />
                </div>
              ))}
            </div>
          </Card>

          {/* Weekly Activity */}
          <Card>
            <h3 className="text-base font-semibold text-surface-100 mb-4">This Week</h3>
            <div className="flex items-end gap-2 h-24">
              {weekData.map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-md bg-gradient-to-t from-brand-500 to-purple-500 transition-all hover:opacity-80" style={{ height: `${v * 1.5}px`, minHeight: "8px" }} />
                  <span className="text-xs text-surface-500">{["M","T","W","T","F","S","S"][i]}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <h3 className="text-base font-semibold text-surface-100 mb-4">AI Recommends</h3>
            <div className="space-y-3">
              {aiRecommendations.map((r, i) => (
                <div key={i} className="p-3 rounded-xl bg-gradient-to-r from-brand-500/5 to-purple-500/5 border border-brand-500/10 cursor-pointer hover:border-brand-500/30 transition-all">
                  <p className="text-sm font-medium text-surface-200">{r.title}</p>
                  <p className="text-xs text-surface-400 mt-1">{r.desc}</p>
                  <p className="text-xs text-brand-400 mt-2">{r.videos}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Learning Calendar & Knowledge Graph Section */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <h3 className="text-base font-semibold text-surface-100 mb-4">Learning Calendar</h3>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: 30 }, (_, i) => {
              const levels = ["bg-surface-800", "bg-green-900/50", "bg-green-800", "bg-green-600", "bg-green-500"];
              const level = Math.random() > 0.4 ? Math.floor(Math.random() * 5) : 0;
              return <div key={i} className={`heatmap-cell ${levels[level]}`} title={`Day ${i + 1}`} />;
            })}
          </div>
        </Card>
        <Card>
          <h3 className="text-base font-semibold text-surface-100 mb-4">Knowledge Graph</h3>
          <div className="flex items-center justify-center h-32">
            <div className="text-center">
              <p className="text-2xl mb-2">🧠</p>
              <p className="text-sm text-surface-400">128 knowledge nodes connected</p>
              <p className="text-xs text-surface-500 mt-1">AI is organizing your learning</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Import Modal */}
      <Modal open={importOpen} onClose={() => setImportOpen(false)} title="Import Video">
        <div className="space-y-4">
          <Input label="Video URL" placeholder="Paste video link from any platform..." value={videoUrl} onChange={e => setVideoUrl(e.target.value)} icon="🔗" />
          <div className="flex gap-2">
            <span className="tag">🎵 Douyin</span>
            <span className="tag">📺 Bilibili</span>
            <span className="tag">📕 Xiaohongshu</span>
            <span className="tag">▶️ YouTube</span>
          </div>
          <p className="text-xs text-surface-500">Paste any video link. AI will automatically analyze and categorize it.</p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setImportOpen(false)}>Cancel</Button>
            <Button disabled={!videoUrl.trim()} onClick={() => { setImportOpen(false); setVideoUrl(""); }}>Import & Analyze</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
