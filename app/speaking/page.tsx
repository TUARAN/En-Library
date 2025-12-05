import { PromptList } from '../../components/speaking/prompt-list';

export default function SpeakingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Speaking</h1>
      <p>Practice with prompts and record yourself.</p>
      <PromptList />
    </div>
  );
}
