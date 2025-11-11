import PostDetail from "../../components/PostDetail";
import ErrorFallback from "../../components/ErrorFallback";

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

async function getPostData(id: string) {
  try {
    const postRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    );
    if (!postRes.ok) throw new Error("Failed to fetch post");
    const post: Post = await postRes.json();

    const [userRes, commentsRes] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`),
    ]);

    if (!userRes.ok) throw new Error("Failed to fetch user");
    const author: User = await userRes.json();

    if (!commentsRes.ok) throw new Error("Failed to fetch comments");
    const comments: Comment[] = await commentsRes.json();

    return { post, author, comments };
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getRecommendedPosts(currentPostId: number, count: number = 6) {
  try {
    const allPostsRes = await fetch(
      `https://jsonplaceholder.typicode.com/posts`
    );
    if (!allPostsRes.ok) throw new Error("Failed to fetch all posts");
    const allPosts: RecommendedPost[] = await allPostsRes.json();

    const filteredPosts = allPosts.filter((post) => post.id !== currentPostId);
    const shuffled = [...filteredPosts].sort(() => 0.5 - Math.random());

    return shuffled.slice(0, count);
  } catch (error) {
    console.error("Error fetching recommended posts:", error);
    return [];
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const resolvedParams = await params;
  const postId = resolvedParams.id;
  const postIdNumber = parseInt(postId);

  const [data, recommendedPosts] = await Promise.all([
    getPostData(postId),
    getRecommendedPosts(postIdNumber || 0, 6),
  ]);

  if (!data) {
    return (
      <ErrorFallback
        href="/posts"
        message="ไม่พบบทความที่คุณค้นหา หรือการโหลดข้อมูลล้มเหลว"
        buttonText="กลับหน้ารายการบทความ"
      />
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <PostDetail
          post={data.post}
          author={data.author}
          comments={data.comments}
          recommendedPosts={recommendedPosts}
        />
      </div>
    </div>
  );
}
