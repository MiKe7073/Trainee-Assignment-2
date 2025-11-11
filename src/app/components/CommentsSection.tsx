import { useState } from "react";
interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

interface CommentsSectionProps {
  comments: Comment[];
}

export default function CommentsSection({ comments }: CommentsSectionProps) {
  const [showComments, setShowComments] = useState(false);

  return (
    <section className="mt-4 pt-4 border-t-2 border-gray-200">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6 sm:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl/[24px] sm:text-2xl font-bold text-gray-900 flex items-center">
              <svg
                className="w-6 h-6 mr-2 text-indigo-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
                  clipRule="evenodd"
                />
              </svg>
              ความคิดเห็น ({comments.length})
            </h2>
            <button
              onClick={() => setShowComments(!showComments)}
              className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm transition-colors"
            >
              {showComments ? "ซ่อน" : "แสดง"}
            </button>
          </div>
        </div>

        {showComments && (
          <div className="divide-y divide-gray-200">
            {comments.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-xl/[24px] sm:text-2xl">
                ยังไม่มีความคิดเห็น
              </div>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-6 sm:p-8 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {comment.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-gray-900 truncate">
                          {comment.name}
                        </h4>
                        <span className="text-xs text-gray-500 ml-2">
                          #{comment.id}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {comment.email}
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {comment.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
