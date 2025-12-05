import { ArticleList } from '../../components/reading/article-list';

export default function ReadingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Reading</h1>
      <p>Read graded articles and track comprehension.</p>
      <ArticleList />
    </div>
  );
}
