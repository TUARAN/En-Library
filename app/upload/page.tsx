"use client";
import { useState } from 'react';

export default function UploadPage() {
  const [result, setResult] = useState<string>('');
  const [type, setType] = useState<'deck'|'article'|'prompt'>('deck');
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Upload Content</h1>
      <p>Upload JSON files for decks, articles, or speaking prompts.</p>
      <div className="flex items-center gap-2">
        <label className="text-sm">Type</label>
        <select className="border rounded px-2 py-1 text-sm" value={type} onChange={e=>setType(e.target.value as any)}>
          <option value="deck">Deck</option>
          <option value="article">Article</option>
          <option value="prompt">Prompt</option>
        </select>
      </div>
      <input type="file" accept="application/json" onChange={async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const text = await file.text();
        try {
          const data = JSON.parse(text);
          const res = await fetch(`/api/upload?type=${type}`, { method: 'POST', body: JSON.stringify(data) });
          const msg = await res.text();
          setResult(msg);
        } catch (err:any) {
          setResult('Invalid JSON: ' + err.message);
        }
      }} />
      {result && <div className="text-sm text-slate-700 dark:text-slate-300">{result}</div>}
    </div>
  );
}
