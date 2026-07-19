"use client";
import React, { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";

const cards = [
  {
    id: 1, title: "Transformer Architecture", domain: "AI",
    oneLine: "The Transformer model uses self-attention to process sequential data in parallel",
    summary: "Transformers revolutionized NLP by replacing RNNs with attention mechanisms. The key innovation is the self-attention layer that allows the model to weigh the importance of different input tokens simultaneously.",
    keyKnowledge: ["Self-attention mechanism", "Multi-head attention", "Positional encoding", "Encoder-decoder structure"],
    concepts: ["Attention", "Transformer", "NLP", "Deep Learning"],
    related: ["LLM Fundamentals", "Attention Is All You Need"],
    date: "2026-07-18"
  },
  {
    id: 2, title: "RAG Pipeline Architecture", domain: "AI",
    oneLine: "Retrieval-Augmented Generation combines document retrieval with LLM generation for accurate answers",
    summary: "RAG enhances LLM outputs by first retrieving relevant documents from a knowledge base, then feeding them as context to the generation model. This reduces hallucinations and enables access to up-to-date information.",
    keyKnowledge: ["Document chunking & embedding", "Vector similarity search", "Context augmentation", "Hybrid search strategies"],
    concepts: ["RAG", "Embedding", "Vector DB", "Information Retrieval"],
    related: ["Building RAG Pipelines", "Vector Database Basics"],
    date: "2026-07-16"
  },
  {
    id: 3, title: "Python Async Programming", domain: "Python",
    oneLine: "Async/await enables concurrent execution in Python without threads",
    summary: "Python's async/await syntax allows writing concurrent code that runs in a single thread using an event loop. It's particularly useful for I/O-bound operations like web requests and file operations.",
    keyKnowledge: ["Event loop mechanics", "Coroutine vs Task", "Async context managers", "Common pitfalls"],
    concepts: ["Async", "Await", "Coroutine", "Event Loop"],
    related: ["Python Concurrency", "Asyncio Best Practices"],
    date: "2026-07-15"
  },
  {
    id: 4, title: "Prompt Engineering Patterns", domain: "AI",
    oneLine: "Effective prompting uses structured patterns to guide LLM behavior",
    summary: "Prompt engineering is the art of crafting inputs to LLMs to get desired outputs. Key patterns include chain-of-thought, few-shot, role-playing, and structured output formatting.",
    keyKnowledge: ["Chain-of-thought prompting", "Few-shot learning", "Role-based prompts", "Output formatting"],
    concepts: ["Prompt", "Few-shot", "Chain-of-Thought", "Instruction Tuning"],
    related: ["Prompt Engineering Masterclass"],
    date: "2026-07-14"
  },
];

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof cards[0] | null>(null);

  const filtered = cards.filter(c =>
    !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.keyKnowledge.some(k => k.toLowerCase().includes(search.toLowerCase()))
  );

  if (selected) {
    return (
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <button onClick={() => setSelected(null)} className="text-sm text-brand-400 hover:text-brand-300 transition-colors">
          ← Back to Knowledge Base
        </button>
        <Card>
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex gap-2 mb-2">
                  <Badge>{selected.domain}</Badge>
                </div>
                <h2 className="text-xl font-bold text-surface-100">{selected.title}</h2>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-brand-500/5 to-purple-500/5 border border-brand-500/10">
              <p className="text-sm font-medium text-brand-300">💡 One-line Summary</p>
              <p className="text-sm text-surface-200 mt-1">{selected.oneLine}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-surface-300 mb-2">Detailed Summary</h3>
              <p className="text-sm text-surface-400 leading-relaxed">{selected.summary}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-surface-300 mb-2">Key Knowledge</h3>
              <ul className="space-y-1.5">
                {selected.keyKnowledge.map((k, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-surface-400">
                    <span className="text-brand-400 mt-0.5">▸</span>
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-surface-300 mb-2">Key Concepts</h3>
              <div className="flex flex-wrap gap-1.5">
                {selected.concepts.map(c => <span key={c} className="tag">{c}</span>)}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-surface-300 mb-2">Related Videos</h3>
              <div className="space-y-1">
                {selected.related.map(r => (
                  <p key={r} className="text-sm text-brand-400 hover:text-brand-300 cursor-pointer">{r}</p>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="flex-1 max-w-md">
          <Input placeholder="Search knowledge cards..." value={search} onChange={e => setSearch(e.target.value)} icon="🔍" />
        </div>
        <Badge variant="info">{filtered.length} cards</Badge>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {filtered.map(card => (
          <Card key={card.id} hover onClick={() => setSelected(card)}>
            <div className="flex items-start justify-between mb-2">
              <Badge>{card.domain}</Badge>
              <span className="text-xs text-surface-500">{card.date}</span>
            </div>
            <h3 className="text-base font-semibold text-surface-100 mb-2">{card.title}</h3>
            <p className="text-sm text-surface-400 line-clamp-2 mb-3">{card.oneLine}</p>
            <div className="flex flex-wrap gap-1">
              {card.concepts.slice(0, 3).map(c => <span key={c} className="tag">{c}</span>)}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
