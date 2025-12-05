"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

type ArticleMeta = { id: string; title: string; level: string; tags: string[] };

export function ArticleList() {
  const [articles, setArticles] = useState<ArticleMeta[]>([]);
  useEffect(() => {
    fetch('/api/content/articles').then(r => r.json()).then(setArticles).catch(() => setArticles([]));
  }, []);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {articles.map(a => (
        <Link key={a.id} href={`/reading/${a.id}`} className="group block bg-white dark:bg-slate-800 rounded-3xl border-4 border-pastel-mint p-6 hover:shadow-cartoon transition-all hover:-translate-y-1">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 group-hover:text-teal-600 transition-colors">{a.title}</h3>
            <span className="bg-pastel-mint text-teal-800 text-xs font-bold px-3 py-1 rounded-full">Level {a.level}</span>
          </div>
          <div className="flex gap-2 mt-4">
            {a.tags.map(t => (
              <span key={t} className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg">#{t}</span>
            ))}
          </div>
        </Link>
      ))}
      {articles.length === 0 && <div className="text-lg text-slate-400 font-medium italic">No articles found yet! 🐛</div>}
    </div>
  );
}
