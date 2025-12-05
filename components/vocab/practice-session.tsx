"use client";
import { useEffect, useState } from 'react';
import { updateVocabProgress } from '../../lib/storage';

type Word = { term: string; definition: string };
type Deck = { id: string; title: string; words: Word[] };

export function PracticeSession({ deckId }: { deckId: string }) {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [index, setIndex] = useState(0);
  const [showDef, setShowDef] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    fetch(`/api/content/decks/${deckId}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed');
        return r.json();
      })
      .then(setDeck)
      .catch(console.error);
  }, [deckId]);

  if (!deck) return <div>Loading deck...</div>;
  if (finished) return (
    <div className="text-center space-y-4">
      <h2 className="text-2xl font-bold">Session Complete!</h2>
      <p>You reviewed {deck.words.length} words.</p>
      <button onClick={() => window.location.href = '/vocabulary'} className="bg-blue-500 text-white px-4 py-2 rounded">Back to List</button>
    </div>
  );

  const currentWord = deck.words[index];

  const handleRate = (correct: boolean) => {
    updateVocabProgress(currentWord.term, correct);
    if (index + 1 >= deck.words.length) {
      setFinished(true);
    } else {
      setIndex(index + 1);
      setShowDef(false);
    }
  };

  return (
    <div className="space-y-6 text-center mt-10">
      <h1 className="text-xl font-bold text-slate-400">{deck.title} <span className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded-lg text-sm ml-2">{index + 1}/{deck.words.length}</span></h1>
      
      <div className="min-h-[300px] flex flex-col justify-center items-center border-4 border-pastel-yellow rounded-[3rem] p-8 shadow-cartoon bg-white dark:bg-slate-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-4 bg-pastel-yellow/30"></div>
        <h2 className="text-5xl font-black mb-6 text-slate-800 dark:text-slate-100">{currentWord.term}</h2>
        {showDef ? (
          <p className="text-2xl font-medium text-pastel-purple-dark dark:text-pastel-purple animate-in zoom-in duration-300">{currentWord.definition}</p>
        ) : (
          <button onClick={() => setShowDef(true)} className="text-slate-400 hover:text-slate-600 font-bold border-b-2 border-dashed border-slate-300 hover:border-slate-500 transition-colors">Tap to flip 👆</button>
        )}
      </div>

      {showDef && (
        <div className="flex justify-center gap-6 animate-in slide-in-from-bottom-4 fade-in duration-300">
          <button onClick={() => handleRate(false)} className="bg-pastel-pink text-white px-8 py-4 rounded-2xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-1 transition-all font-bold text-lg border-b-4 border-red-300 active:border-b-0 active:translate-y-2">Hard 😓</button>
          <button onClick={() => handleRate(true)} className="bg-pastel-mint text-teal-800 px-8 py-4 rounded-2xl shadow-cartoon hover:shadow-cartoon-hover hover:translate-y-1 transition-all font-bold text-lg border-b-4 border-teal-200 active:border-b-0 active:translate-y-2">Easy 🤩</button>
        </div>
      )}
    </div>
  );
}
