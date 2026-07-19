"use client";
import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";

interface TreeNode {
  id: string;
  name: string;
  icon: string;
  color: string;
  level: number;
  progress: number;
  children?: TreeNode[];
  videos?: { title: string; status: string }[];
}

const treeData: TreeNode[] = [
  {
    id: "1", name: "AI Development", icon: "🤖", color: "#6366f1", level: 0, progress: 45,
    children: [
      {
        id: "1-1", name: "Python", icon: "🐍", color: "#22c55e", level: 1, progress: 65,
        videos: [
          { title: "Python Async/Await Deep Dive", status: "completed" },
          { title: "Python Decorators Explained", status: "completed" },
          { title: "Type Hints & Pydantic", status: "in_progress" },
        ]
      },
      {
        id: "1-2", name: "Prompt Engineering", icon: "💬", color: "#a855f7", level: 1, progress: 82,
        videos: [
          { title: "Prompt Engineering Masterclass", status: "completed" },
          { title: "Chain of Thought Prompting", status: "completed" },
        ]
      },
      {
        id: "1-3", name: "LLM", icon: "🧠", color: "#3b82f6", level: 1, progress: 45,
        children: [
          {
            id: "1-3-1", name: "RAG", icon: "📚", color: "#eab308", level: 2, progress: 30,
            videos: [{ title: "Building RAG Pipelines", status: "in_progress" }]
          },
          {
            id: "1-3-2", name: "MCP", icon: "🔌", color: "#ec4899", level: 2, progress: 10,
            videos: [{ title: "Introduction to MCP Protocol", status: "pending" }]
          },
          {
            id: "1-3-3", name: "Agent", icon: "⚡", color: "#f97316", level: 2, progress: 20,
            videos: [{ title: "AI Agent Development with LangChain", status: "in_progress" }]
          },
        ]
      },
    ]
  },
  {
    id: "2", name: "Photography", icon: "📷", color: "#22c55e", level: 0, progress: 35,
    children: [
      {
        id: "2-1", name: "Composition", icon: "🎨", color: "#3b82f6", level: 1, progress: 50,
        videos: [{ title: "Photography Composition Rules", status: "completed" }]
      },
      {
        id: "2-2", name: "Lighting", icon: "💡", color: "#eab308", level: 1, progress: 20,
        videos: [{ title: "Lighting Techniques for Beginners", status: "pending" }]
      },
    ]
  },
];

function TreeNodeComponent({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="relative">
      <div
        className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-800/30 transition-colors cursor-pointer group"
        style={{ marginLeft: depth * 24 }}
        onClick={() => setExpanded(!expanded)}
      >
        {hasChildren && (
          <span className={`text-xs text-surface-500 transition-transform ${expanded ? "rotate-90" : ""}`}>▶</span>
        )}
        {!hasChildren && <span className="w-3" />}
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: `${node.color}15` }}>
          <span>{node.icon}</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-surface-200">{node.name}</span>
            <span className="text-xs text-surface-500">{node.progress}%</span>
          </div>
          <ProgressBar value={node.progress} color={node.color} />
        </div>
        {node.videos && <span className="text-xs text-surface-500">{node.videos.length} videos</span>}
      </div>

      {expanded && hasChildren && (
        <div className="ml-6 pl-6 border-l border-surface-700/50 space-y-1">
          {node.children!.map(child => (
            <TreeNodeComponent key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}

      {expanded && node.videos && node.videos.length > 0 && (
        <div className="ml-6 pl-6 border-l border-surface-700/50 space-y-1 mt-1">
          {node.videos.map((v, i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-1.5 text-sm text-surface-400 hover:text-surface-200 cursor-pointer rounded-lg hover:bg-surface-800/30" style={{ marginLeft: depth * 24 + 24 }}>
              <span>{v.status === "completed" ? "✅" : v.status === "in_progress" ? "🔄" : "⏳"}</span>
              <span>{v.title}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function KnowledgeTreePage() {
  const [view, setView] = useState<"tree" | "graph">("tree");

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-surface-400">AI automatically organizes videos into a skill tree</p>
        </div>
        <div className="flex bg-surface-800 rounded-xl border border-surface-700">
          <button onClick={() => setView("tree")} className={`px-4 py-2 rounded-xl text-sm ${view === "tree" ? "bg-surface-700 text-surface-200" : "text-surface-400"}`}>🌳 Tree</button>
          <button onClick={() => setView("graph")} className={`px-4 py-2 rounded-xl text-sm ${view === "graph" ? "bg-surface-700 text-surface-200" : "text-surface-400"}`}>🔍 Graph</button>
        </div>
      </div>

      {view === "tree" ? (
        <Card>
          <div className="space-y-2">
            {treeData.map(node => (
              <TreeNodeComponent key={node.id} node={node} />
            ))}
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-3xl mb-4">📗</p>
              <p className="text-surface-400">Knowledge Graph View</p>
              <p className="text-xs text-surface-500 mt-2">Interactive graph visualization coming soon</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
