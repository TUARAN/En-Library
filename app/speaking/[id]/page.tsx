import { Recorder } from '../../../components/speaking/recorder';

export default function PromptPage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-2xl mx-auto">
      <Recorder promptId={params.id} />
    </div>
  );
}
