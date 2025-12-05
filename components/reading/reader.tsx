"use client";
import { useEffect, useState } from 'react';
import { markArticleRead } from '../../lib/storage';

type Question = { q: string; a: string[] };
type Article = { id: string; title: string; body: string; questions?: Question[] };

export function Reader({ articleId }: { articleId: string }) {
  const [article, setArticle] = useState<Article | null>(null);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    fetch(`/api/content/articles/${articleId}`)
      .then(r => r.json())
      .then(setArticle)
      .catch(console.error);
  }, [articleId]);

  if (!article) return <div>Loading article...</div>;

  return (
    <div className="space-y-8">
      <header className="border-b-4 border-pastel-mint pb-6 border-dashed">
        <h1 className="text-4xl font-black mb-2 text-slate-800 dark:text-slate-100">{article.title}</h1>
        <div className="text-lg font-medium text-slate-500">Read carefully and answer the questions below. 🧐</div>
      </header>

      <article className="prose prose-lg dark:prose-invert max-w-none leading-loose whitespace-pre-wrap font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-cartoon border-2 border-slate-100 dark:border-slate-700">
        {article.body}
      </article>

      <div className="bg-pastel-mint/20 dark:bg-slate-800 p-8 rounded-[2rem] space-y-6 border-4 border-pastel-mint">
        <h3 className="text-2xl font-bold text-teal-800 dark:text-teal-200">Comprehension Check 🧠</h3>
        {article.questions?.map((q, i) => (
          <div key={i} className="space-y-3 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm">
            <p className="font-bold text-lg">{i + 1}. {q.q}</p>
            {showAnswers && (
              <div className="text-teal-600 dark:text-teal-400 pl-4 border-l-4 border-pastel-mint font-bold animate-in slide-in-from-left-2">
                Answer: {q.a.join(', ')}
              </div>
            )}
          </div>
        ))}
        
        <div className="pt-4 flex gap-4">
          <button 
            onClick={() => setShowAnswers(!showAnswers)} 
            className="px-6 py-3 border-2 border-slate-300 rounded-xl font-bold hover:bg-white hover:shadow-cartoon transition-all"
          >
            {showAnswers ? 'Hide Answers 🙈' : 'Check Answers 🔍'}
          </button>
          <button 
            onClick={() => { markArticleRead(article.id); alert('Marked as read! 🎉'); }}
            className="px-6 py-3 bg-pastel-mint text-teal-900 font-bold rounded-xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-1 transition-all border-b-4 border-teal-200 active:border-b-0 active:translate-y-2"
          >
            Finish Reading ✅
          </button>
        </div>
      </div>
    </div>
  );
}
