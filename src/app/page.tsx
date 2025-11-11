"use client";

import { useEffect, useState } from "react";
import PostCard from "./components/PostCard";
import api from "./lib/axios";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export default function BlogListPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [displayPosts, setDisplayPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [postsResponse] = await Promise.all([
          api.get<Post[]>("/posts"),
          api.get<User[]>("/users"),
        ]);

        setDisplayPosts(postsResponse.data);
      } catch (err) {
        setError("โหลดข้อมูลบทความไม่สำเร็จ");
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-indigo-600 font-medium">กำลังโหลด...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
          <div className="text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              เกิดข้อผิดพลาด
            </h2>
            <p className="text-gray-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              ลองอีกครั้ง
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 font-serif">
            Blog Post
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayPosts.length > 0 ? (
            displayPosts.map((post) => (
              <PostCard
                key={post.id}
                id={post.id}
                userId={post.userId}
                title={post.title}
                body={post.body}
              />
            ))
          ) : (
            <div className="col-span-full text-center p-12 bg-white rounded-2xl shadow-lg">
              <div className="text-gray-400 text-6xl mb-4">📝</div>
              <p className="text-xl font-semibold text-gray-700 mb-2">
                ไม่พบบทความที่ตรงกับเงื่อนไข
              </p>
              <p className="text-gray-500">
                ลองเลือกผู้เขียนท่านอื่น หรือล้างตัวกรองเพื่อดูบทความทั้งหมด
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
