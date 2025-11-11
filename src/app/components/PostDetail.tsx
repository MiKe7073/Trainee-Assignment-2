"use client";
import Link from "next/link";
import CommentsSection from "./CommentsSection";
import RecommendedPosts from "./RecommendedPosts";

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  website: string;
}

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

interface RecommendedPost {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface PostDetailProps {
  post: {
    userId: number;
    id: number;
    title: string;
    body: string;
  };
  author: User;
  comments: Comment[];
  recommendedPosts: RecommendedPost[];
}

export default function PostDetail({
  post,
  author,
  comments,
  recommendedPosts,
}: PostDetailProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/"
        prefetch={true}
        className="inline-flex items-center text-indigo-800 hover:text-indigo-600 font-semibold mb-6 group"
      >
        <svg
          className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        กลับหน้าหลัก
      </Link>
      <article className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
        <div className="bg-linear-to-r from-indigo-700 to-purple-800 p-6 sm:p-8">
          <h1 className="text-xl/[24px] sm:text-3xl font-bold text-white leading-tight">
            {post.title}
          </h1>
        </div>

        <div className="border-b border-gray-200 bg-gray-50 p-6 sm:p-8">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
              {author.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-lg/[16px] sm:text-xl font-bold text-gray-900">
                {author.name}
              </h3>
              <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-600">
                <span className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  {author.email}
                </span>
                <span className="flex items-center">
                  <svg
                    className="w-4 h-4 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {author.website}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {post.body}
            </p>
          </div>
        </div>
      </article>
      <RecommendedPosts recommendedPosts={recommendedPosts} />
      <CommentsSection comments={comments} />
    </div>
  );
}
