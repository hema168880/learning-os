"use client";
import React from "react";
import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard", "/videos": "Video Library",
  "/knowledge-tree": "Knowledge Tree", "/courses": "Learning Courses",
  "/knowledge-base": "Knowledge Base", "/progress": "Learning Progress",
};

export default function Header() {
  const pathname = usePathname();
  const title = titles[pathname || ""] || "Learning OS";
  return (
    <header className="sticky top-0 z-30 glass border-b border-surface-800/50 px-6 py-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-surface-100">{title}</h2>
          <p className="text-xs text-surface-500 mt-0.5">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 rounded-xl bg-surface-800 border border-surface-700 flex items-center justify-center text-surface-400 hover:text-surface-200 transition-colors">🔔</button>
          <button className="w-9 h-9 rounded-xl bg-surface-800 border border-surface-700 flex items-center justify-center text-surface-400 hover:text-surface-200 transition-colors">⚙️</button>
        </div>
      </div>
    </header>
  );
}
