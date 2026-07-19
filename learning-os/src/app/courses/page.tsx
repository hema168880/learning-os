"use client";
import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import Modal from "@/components/ui/Modal";

const activeCourses = [
  {
    id: 1, title: "AI Agent Development Bootcamp", totalDays: 7, currentDay: 3, progress: 42,
    description: "From basics to building your own AI agents",
    skills: ["Python", "LLM", "Prompt", "Agent"],
    days: [
      { day: 1, title: "Python Fundamentals for AI", status: "done", videos: ["Python Async/Await"] },
      { day: 2, title: "Understanding LLMs", status: "done", videos: ["Transformer Architecture"] },
      { day: 3, title: "Prompt Engineering Essentials", status: "current", videos: ["Prompt Engineering Masterclass"] },
      { day: 4, title: "Introduction to RAG", status: "pending", videos: ["Building RAG Pipelines"] },
      { day: 5, title: "Tool Use & Function Calling", status: "pending", videos: [] },
      { day: 6, title: "Building Your First Agent", status: "pending", videos: [] },
      { day: 7, title: "Final Project", status: "pending", videos: [] },
    ]
  },
  {
    id: 2, title: "Prompt Engineering from Zero to Hero", totalDays: 5, currentDay: 4, progress: 80,
    description: "Master the art of prompting",
    skills: ["Prompt"],
    days: [
      { day: 1, title: "What is Prompt Engineering", status: "done", videos: [] },
      { day: 2, title: "Basic Prompt Patterns", status: "done", videos: [] },
      { day: 3, title: "Advanced Techniques", status: "done", videos: [] },
      { day: 4, title: "Chain of Thought", status: "current", videos: ["Chain of Thought Prompting"] },
      { day: 5, title: "Real-world Applications", status: "pending", videos: [] },
    ]
  },
  {
    id: 3, title: "Python Deep Dive", totalDays: 10, currentDay: 5, progress: 50,
    description: "Go from intermediate to advanced Python",
    skills: ["Python"],
    days: [
      { day: 1, title: "Review Basics", status: "done", videos: [] },
      { day: 2, title: "Decorators & Generators", status: "done", videos: ["Python Decorators Explained"] },
      { day: 3, title: "Async Programming", status: "done", videos: ["Python Async/Await Deep Dive"] },
      { day: 4, title: "Type System", status: "done", videos: [] },
      { day: 5, title: "Testing & Debugging", status: "current", videos: [] },
      { day: 6, title: "Design Patterns", status: "pending", videos: [] },
    ]
  },
];

export default function CoursesPage() {
  const [selectedCourse, setSelectedCourse] = useState<typeof activeCourses[0] | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-400">AI-generated learning paths adapted to your videos</p>
        <Button onClick={() => setCreateOpen(true)} icon="+">New Course</Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {activeCourses.map(course => (
          <Card key={course.id} hover onClick={() => setSelectedCourse(course)}>
            <div className="flex items-start justify-between mb-3">
              <Badge variant="info">Day {course.currentDay}/{course.totalDays}</Badge>
              <span className="text-xs text-surface-500">{course.progress}%</span>
            </div>
            <h3 className="text-base font-semibold text-surface-100 mb-1">{course.title}</h3>
            <p className="text-xs text-surface-400 mb-3">{course.description}</p>
            <ProgressBar value={course.progress} size="sm" />
            <div className="flex gap-1 mt-3">
              {course.skills.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
          </Card>
        ))}
      </div>

      {/* Course Detail */}
      <Modal open={!!selectedCourse} onClose={() => setSelectedCourse(null)} title={selectedCourse?.title || ""}>
        {selectedCourse && (
          <div className="space-y-4">
            <p className="text-sm text-surface-400">{selectedCourse.description}</p>
            <ProgressBar value={selectedCourse.progress} showLabel size="lg" />
            <div className="space-y-2">
              {selectedCourse.days.map(day => (
                <div key={day.day} className={`flex items-center gap-3 p-3 rounded-xl border transition-all
                  ${day.status === "current" ? "border-brand-500/30 bg-brand-500/5" : day.status === "done" ? "border-green-500/20 bg-green-500/5" : "border-surface-700/30"}
                `}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                    ${day.status === "done" ? "bg-green-500 text-white" : day.status === "current" ? "bg-brand-500 text-white" : "bg-surface-700 text-surface-400"}
                  `}>
                    {day.status === "done" ? "✓" : day.day}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${day.status === "done" ? "text-surface-400 line-through" : "text-surface-200"}`}>
                      {day.title}
                    </p>
                    {day.videos.length > 0 && (
                      <p className="text-xs text-surface-500 mt-0.5">{day.videos.join(", ")}</p>
                    )}
                  </div>
                  {day.status === "current" && <Badge>Today</Badge>}
                </div>
              ))}
            </div>
            <Button className="w-full">Continue Learning</Button>
          </div>
        )}
      </Modal>

      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create New Course">
        <div className="space-y-4">
          <p className="text-sm text-surface-400">What do you want to learn? AI will create a personalized course from your video library.</p>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Learning Goal</label>
            <input className="w-full rounded-xl border border-surface-700 bg-surface-900/50 px-4 py-2.5 text-sm text-surface-100 placeholder-surface-500 focus:outline-none focus:border-brand-500" placeholder="e.g., I want to build AI Agents" />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-300 mb-1.5">Focus Areas</label>
            <div className="flex gap-2">
              <span className="tag cursor-pointer hover:bg-brand-500/30">Python</span>
              <span className="tag cursor-pointer hover:bg-brand-500/30">LLM</span>
              <span className="tag cursor-pointer hover:bg-brand-500/30">Agent</span>
              <span className="tag cursor-pointer hover:bg-brand-500/30">RAG</span>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button>Generate Course with AI</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
