import PostCard from "./PostCard";

interface RecommendedPost {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface RecommendedPostsProps {
  recommendedPosts: RecommendedPost[];
}

export default function RecommendedPosts({
  recommendedPosts,
}: RecommendedPostsProps) {
  if (recommendedPosts.length === 0) return null;

  return (
    <section className="mt-4 pt-4 border-t-2 border-gray-200">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-full p-3 shadow-lg">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-xl/[24px] sm:text-2xl font-bold text-gray-900">
            บทความแนะนำ
          </h2>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 px-2 scroll-smooth snap-x snap-mandatory custom-scrollbar">
        {recommendedPosts.map((post) => (
          <div
            key={post.id}
            className="shrink-0 w-80 snap-start text-xl/[18px] sm:text-xl/[24px]"
          >
            <PostCard
              id={post.id}
              userId={post.userId}
              title={post.title}
              body={post.body}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
