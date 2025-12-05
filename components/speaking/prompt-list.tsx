"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

type PromptMeta = { id: string; title: string; tags: string[] };

export function PromptList() {
  const [prompts, setPrompts] = useState<PromptMeta[]>([]);
  useEffect(() => {
    fetch('/api/content/prompts').then(r => r.json()).then(setPrompts).catch(() => setPrompts([]));
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {prompts.map(p => (
        <Link key={p.id} href={`/speaking/${p.id}`} className="group block bg-white dark:bg-slate-800 rounded-3xl border-4 border-pastel-pink p-6 hover:shadow-cartoon transition-all hover:-translate-y-1">
          <div className="mb-2">
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 group-hover:text-pink-500 transition-colors">{p.title}</h3>
          </div>
          <div className="flex gap-2 mt-4">
            {p.tags.map(t => (
              <span key={t} className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg">#{t}</span>
            ))}
          </div>
        </Link>
      ))}
      {prompts.length === 0 && <div className="text-lg text-slate-400 font-medium italic">No prompts found yet! 🦜</div>}
    </div>
  );
}
