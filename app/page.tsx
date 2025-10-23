import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-indigo-600">🤖 AI for Humans</h1>
          <p className="text-gray-600 mt-2">Making AI simple, one post at a time</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {posts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-600">No posts yet. Check back at 10:00 AM daily for new content!</p>
            </div>
          ) : (
            posts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <Link href={`/post/${post.slug}`}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2 hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h2>
                </Link>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <time>{new Date(post.publishedAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</time>
                  <span>•</span>
                  <span>{post.readTime} min read</span>
                </div>
                <p className="text-gray-700 mb-4">{post.excerpt}</p>
                <Link 
                  href={`/post/${post.slug}`}
                  className="text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
                >
                  Read more →
                </Link>
              </article>
            ))
          )}
        </div>
      </main>

      <footer className="bg-white mt-16 border-t">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-600">
          <p>© 2025 AI for Humans - Explaining AI like you&apos;re 5, every day at 10:00 AM</p>
        </div>
      </footer>
    </div>
  );
}
