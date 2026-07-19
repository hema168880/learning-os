"use client";
import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import ProgressBar from "@/components/ui/ProgressBar";

type ViewMode = "grid" | "list";

const videos = [
  { id: 1, title: "Understanding Transformer Architecture", platform: "youtube", duration: "24:15", status: "analyzed", domain: "AI", keywords: ["Transformer", "Attention", "NLP"], date: "2026-07-18" },
  { id: 2, title: "Python Async/Await Deep Dive", platform: "bilibili", duration: "18:30", status: "analyzed", domain: "Python", keywords: ["Async", "Await", "Coroutine"], date: "2026-07-17" },
  { id: 3, title: "Building RAG Pipelines from Scratch", platform: "youtube", duration: "35:00", status: "analyzed", domain: "AI", keywords: ["RAG", "Embedding", "Vector DB"], date: "2026-07-16" },
  { id: 4, title: "Prompt Engineering Masterclass", platform: "douyin", duration: "12:45", status: "analyzed", domain: "AI", keywords: ["Prompt", "GPT", "LLM"], date: "2026-07-15" },
  { id: 5, title: "Introduction to MCP Protocol", platform: "youtube", duration: "28:00", status: "pending", domain: "AI", keywords: ["MCP", "Protocol", "Tool"], date: "2026-07-14" },
  { id: 6, title: "Photography Composition Rules", platform: "xiaohongshu", duration: "08:20", status: "analyzed", domain: "Photography", keywords: ["Composition", "Rule of Thirds"], date: "2026-07-13" },
  { id: 7, title: "AI Agent Development with LangChain", platform: "youtube", duration: "42:00", status: "analyzed", domain: "AI", keywords: ["Agent", "LangChain", "Tool"], date: "2026-07-12" },
  { id: 8, title: "Lighting Techniques for Beginners", platform: "bilibili", duration: "15:00", status: "analyzed", domain: "Photography", keywords: ["Lighting", "Studio"], date: "2026-07-11" },
];

const platforms = ["youtube", "bilibili", "douyin", "xiaohongshu", "web", "local"];

export default function VideosPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [search, setSearch] = useState("");
  const [filterPlatform, setFilterPlatform] = useState("");
  const [filterDomain, setFilterDomain] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);

  const filtered = videos.filter(v => {
    if (search && !v.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterPlatform && v.platform !== filterPlatform) return false;
    if (filterDomain && v.domain !== filterDomain) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <Input placeholder="Search videos..." value={search} onChange={e => setSearch(e.target.value)} icon="🔍" />
        </div>
        <select className="rounded-xl border border-surface-700 bg-surface-900/50 px-3 py-2.5 text-sm text-surface-300 focus:outline-none focus:border-brand-500"
          value={filterPlatform} onChange={e => setFilterPlatform(e.target.value)}>
          <option value="">All Platforms</option>
          {platforms.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
        </select>
        <select className="rounded-xl border border-surface-700 bg-surface-900/50 px-3 py-2.5 text-sm text-surface-300 focus:outline-none focus:border-brand-500"
          value={filterDomain} onChange={e => setFilterDomain(e.target.value)}>
          <option value="">All Domains</option>
          <option value="AI">AI</option>
          <option value="Python">Python</option>
          <option value="Photography">Photography</option>
        </select>
        <div className="flex bg-surface-800 rounded-xl border border-surface-700">
          <button onClick={() => setViewMode("grid")} className={`px-3 py-2 rounded-xl text-sm ${viewMode === "grid" ? "bg-surface-700 text-surface-200" : "text-surface-400"}`}>▦</button>
          <button onClick={() => setViewMode("list")} className={`px-3 py-2 rounded-xl text-sm ${viewMode === "list" ? "bg-surface-700 text-surface-200" : "text-surface-400"}`}>≡</button>
        </div>
        <Button icon="+">Import</Button>
      </div>

      {/* Stats */}
      <div className="flex gap-6 text-sm text-surface-400">
        <span>Total: <strong className="text-surface-200">{videos.length}</strong></span>
        <span>Analyzed: <strong className="text-green-400">{videos.filter(v => v.status === "analyzed").length}</strong></span>
        <span>Pending: <strong className="text-yellow-400">{videos.filter(v => v.status === "pending").length}</strong></span>
      </div>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-4 gap-4">
          {filtered.map(v => (
            <Card key={v.id} hover onClick={() => setSelectedVideo(v)}>
              <div className="aspect-video rounded-xl bg-gradient-to-br from-surface-700 to-surface-800 mb-3 flex items-center justify-center text-2xl">
                {v.platform === "youtube" ? "▶️" : v.platform === "bilibili" ? "📺" : "🎬"}
              </div>
              <h4 className="text-sm font-medium text-surface-200 line-clamp-2 mb-2">{v.title}</h4>
              <div className="flex items-center justify-between">
                <Badge variant={v.status === "analyzed" ? "success" : "warning"}>{v.status}</Badge>
                <span className="text-xs text-surface-500">{v.duration}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {v.keywords.slice(0, 2).map(k => <span key={k} className="tag">{k}</span>)}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="space-y-2">
          {filtered.map(v => (
            <div key={v.id} className="flex items-center gap-4 p-4 rounded-xl bg-surface-800/30 border border-surface-800/50 hover:bg-surface-800/50 transition-colors cursor-pointer" onClick={() => setSelectedVideo(v)}>
              <div className="w-16 h-10 rounded-lg bg-surface-700 flex items-center justify-center text-sm">🎬</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-surface-200 truncate">{v.title}</p>
                <p className="text-xs text-surface-500">{v.domain} • {v.date}</p>
              </div>
              <div className="flex gap-1">
                {v.keywords.slice(0, 2).map(k => <span key={k} className="tag">{k}</span>)}
              </div>
              <span className="text-xs text-surface-500">{v.duration}</span>
              <Badge variant={v.status === "analyzed" ? "success" : "warning"}>{v.status}</Badge>
            </div>
          ))}
        </div>
      )}

      {/* Video Detail Modal */}
      <Modal open={!!selectedVideo} onClose={() => setSelectedVideo(null)} title={selectedVideo?.title || ""}>
        {selectedVideo && (
          <div className="space-y-4">
            <div className="aspect-video rounded-xl bg-gradient-to-br from-surface-700 to-surface-800 flex items-center justify-center text-4xl">▶️</div>
            <div className="flex gap-2">
              <Badge>{selectedVideo.domain}</Badge>
              <Badge variant="info">{selectedVideo.platform}</Badge>
              <Badge variant="success">{selectedVideo.status}</Badge>
            </div>
            <div className="flex flex-wrap gap-1">
              {selectedVideo.keywords.map(k => <span key={k} className="tag">{k}</span>)}
            </div>
            <p className="text-sm text-surface-300">Duration: {selectedVideo.duration}</p>
            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="primary">▶ Watch & Learn</Button>
              <Button size="sm" variant="secondary">View Analysis</Button>
              <Button size="sm" variant="ghost">Delete</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
