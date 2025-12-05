export type Progress = {
  vocab: Record<string, { box: number; nextReview: number }>; // word -> { box (0-5), nextReview (timestamp) }
  reading: Record<string, boolean>; // articleId -> completed
  speaking: Record<string, boolean>; // promptId -> completed
};

const KEY = 'en-learning-progress';

export function getProgress(): Progress {
  if (typeof window === 'undefined') return { vocab: {}, reading: {}, speaking: {} };
  const stored = localStorage.getItem(KEY);
  return stored ? JSON.parse(stored) : { vocab: {}, reading: {}, speaking: {} };
}

export function saveProgress(p: Progress) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function updateVocabProgress(word: string, correct: boolean) {
  const p = getProgress();
  const current = p.vocab[word] || { box: 0, nextReview: 0 };
  // Simple Leitner systemish logic
  let newBox = correct ? current.box + 1 : 0;
  if (newBox > 5) newBox = 5;
  
  // Review intervals in minutes: 1, 10, 60, 300, 1440 (1 day), 4320 (3 days)
  const intervals = [1, 10, 60, 300, 1440, 4320];
  const nextReview = Date.now() + intervals[newBox] * 60 * 1000;

  p.vocab[word] = { box: newBox, nextReview };
  saveProgress(p);
}

export function markArticleRead(id: string) {
  const p = getProgress();
  p.reading[id] = true;
  saveProgress(p);
}

export function markPromptCompleted(id: string) {
  const p = getProgress();
  p.speaking[id] = true;
  saveProgress(p);
}
