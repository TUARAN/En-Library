import { DeckList } from '../../components/vocab/deck-list';

export default function VocabularyPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Vocabulary</h1>
      <p>Practice word decks using spaced repetition.</p>
      <DeckList />
    </div>
  );
}
