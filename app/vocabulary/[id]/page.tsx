import { PracticeSession } from '../../../components/vocab/practice-session';

export default function DeckPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-2xl mx-auto">
      <PracticeSession deckId={params.id} />
    </div>
  );
}
