"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

type DeckMeta = { id: string; title: string; tags: string[]; size: number };

export function DeckList() {
  const [decks, setDecks] = useState<DeckMeta[]>([]);
  useEffect(() => {
    fetch('/api/content/decks').then(r => r.json()).then(setDecks).catch(() => setDecks([]));
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {decks.map(d => (
        <Link key={d.id} href={`/vocabulary/${d.id}`} className="group block bg-white dark:bg-slate-800 rounded-3xl border-4 border-pastel-yellow p-6 hover:shadow-cartoon transition-all hover:-translate-y-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 group-hover:text-pastel-purple-dark transition-colors">{d.title}</h3>
            <span className="bg-pastel-yellow text-slate-700 text-xs font-bold px-3 py-1 rounded-full">{d.size} words</span>
          </div>
          <div className="flex gap-2 mt-4">
            {d.tags.map(t => (
              <span key={t} className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg">#{t}</span>
            ))}
          </div>
        </Link>
      ))}
      {decks.length === 0 && <div className="text-lg text-slate-400 font-medium italic">No decks found yet! 🐣</div>}
    </div>
  );
}
