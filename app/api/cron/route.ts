import { NextResponse } from 'next/server';
import { fetchLatestAINews, selectTrendingTopic } from '@/lib/ai-news';
import { generateBlogPost } from '@/lib/content-generator';
import { savePost } from '@/lib/posts';

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const topics = await fetchLatestAINews();
    const selectedTopic = selectTrendingTopic(topics);
    const post = generateBlogPost(selectedTopic);
    
    await savePost(post);

    return NextResponse.json({ 
      success: true, 
      message: 'Daily post generated successfully',
      post: {
        id: post.id,
        title: post.title,
        slug: post.slug,
        publishedAt: post.publishedAt
      }
    });
  } catch (error) {
    console.error('Error in cron job:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate daily post' },
      { status: 500 }
    );
  }
}
