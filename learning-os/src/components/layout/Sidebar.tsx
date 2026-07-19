"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "◈" },
  { href: "/videos", label: "Videos", icon: "🎬" },
  { href: "/knowledge-tree", label: "Knowledge Tree", icon: "🌳" },
  { href: "/courses", label: "Courses", icon: "📚" },
  { href: "/knowledge-base", label: "Knowledge Base", icon: "🧠" },
  { href: "/progress", label: "Progress", icon: "📈" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-surface-950 border-r border-surface-800/50 z-40 flex flex-col">
      <div className="p-5 border-b border-surface-800/50">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-sm">LO</div>
          <div>
            <h1 className="text-base font-semibold text-surface-100">Learning OS</h1>
            <p className="text-xs text-surface-500">AI Learning Platform</p>
          </div>
        </Link>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(item => {
          const active = pathname?.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${active ? "bg-brand-500/10 text-brand-400 border border-brand-500/20" : "text-surface-400 hover:text-surface-200 hover:bg-surface-800/50 border border-transparent"}`}>
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-surface-800/50">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-surface-800/30">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold">D</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-surface-200 truncate">Demo User</p>
            <p className="text-xs text-surface-500">42 day streak 🔥</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
