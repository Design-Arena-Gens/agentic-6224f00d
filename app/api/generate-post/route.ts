import { NextResponse } from 'next/server';
import { fetchLatestAINews, selectTrendingTopic } from '@/lib/ai-news';
import { generateBlogPost } from '@/lib/content-generator';
import { savePost } from '@/lib/posts';

export async function POST(request: Request) {
  try {
    const topics = await fetchLatestAINews();
    const selectedTopic = selectTrendingTopic(topics);
    const post = generateBlogPost(selectedTopic);
    
    await savePost(post);

    return NextResponse.json({ 
      success: true, 
      post: {
        id: post.id,
        title: post.title,
        slug: post.slug,
        publishedAt: post.publishedAt
      }
    });
  } catch (error) {
    console.error('Error generating post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate post' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ 
    message: 'Use POST to generate a new blog post',
    endpoint: '/api/generate-post'
  });
}
