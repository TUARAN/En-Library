import { Reader } from '../../../components/reading/reader';

export default function ArticlePage({ params }: { params: { id: string } }) {
  return (
    <div className="max-w-3xl mx-auto">
      <Reader articleId={params.id} />
    </div>
  );
}
