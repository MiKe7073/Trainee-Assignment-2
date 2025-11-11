import Link from "next/link";

interface PostCardProps {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export default function PostCard({ id, title, body }: PostCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col h-full">
      <div className="bg-linear-to-r from-indigo-700 to-purple-800 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white line-clamp-2">{title}</h2>
        </div>
      </div>
      <div className="p-6 flex flex-col grow">
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 grow">{body}</p>

        <Link
          href={`/posts/${id}`}
          prefetch={true}
          className="inline-flex items-center text-indigo-800 hover:text-indigo-500 font-semibold text-sm group mt-auto" // mt-auto เพื่อดันลงล่าง
        >
          อ่านเพิ่มเติม
          <svg
            className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
