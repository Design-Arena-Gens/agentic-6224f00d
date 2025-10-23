import { AITopic } from './ai-news';
import { Post } from './posts';

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function generateBlogPost(topic: AITopic): Post {
  const title = `${topic.title}: Explained Like You're 5`;
  const slug = generateSlug(title);
  const id = `${Date.now()}-${slug}`;
  
  const content = generateELI5Content(topic);
  const excerpt = generateExcerpt(topic);
  
  const post: Post = {
    id,
    title,
    slug,
    content,
    excerpt,
    publishedAt: new Date().toISOString(),
    readTime: calculateReadTime(content),
    metaTitle: title,
    metaDescription: excerpt,
    keywords: extractKeywords(topic),
  };

  return post;
}

function generateELI5Content(topic: AITopic): string {
  const templates = [
    {
      intro: `Imagine you have a really smart friend who can learn new things super fast. That's kind of what ${topic.title.toLowerCase()} is all about!`,
      explanation: `${topic.summary} Think of it like this: when you learn to ride a bike, you watch others, try it yourself, and get better with practice. This new AI does something similar, but with computer tasks instead of bikes.`,
      howItWorks: `Here's how it works in simple terms: The computer watches lots of examples, learns the patterns, and then tries to do the same thing. It's like when you learn your ABCs by singing the alphabet song over and over until you remember it!`,
      realWorld: `In the real world, this could help make computers that are better at understanding what people need. Imagine asking your computer a question and it actually understands you like a real person would - that's the goal!`,
      future: `As this technology gets better, we might see computers that can help us with homework, create fun games, or even help doctors take care of sick people. The possibilities are as endless as your imagination!`
    },
    {
      intro: `Have you ever wondered how computers can be so smart? Well, ${topic.title.toLowerCase()} is making them even smarter!`,
      explanation: `${topic.summary} It's like teaching a puppy new tricks, but instead of a puppy, it's a computer program learning to do amazing things.`,
      howItWorks: `The way this works is pretty cool: Scientists show the computer lots and lots of examples, kind of like showing you flashcards to help you learn math. The computer looks at all these examples and figures out the patterns, just like you learned that 2+2 always equals 4.`,
      realWorld: `This technology could change how we use computers every day. Imagine having a computer helper that knows exactly what you need, like a really smart assistant who never gets tired and is always ready to help!`,
      future: `In the future, this could mean computers that understand us better, help us learn new things faster, and make our lives easier in ways we haven't even thought of yet. It's like having a magic wand, but it's real science!`
    }
  ];

  const template = templates[Math.floor(Math.random() * templates.length)];
  
  return `${template.intro}\n\n${template.explanation}\n\n${template.howItWorks}\n\n${template.realWorld}\n\n${template.future}`;
}

function generateExcerpt(topic: AITopic): string {
  return `This breakthrough in AI technology means computers are getting better at understanding and helping humans. ${topic.summary} It's an exciting step toward making technology more helpful and easier to use for everyone!`;
}

function extractKeywords(topic: AITopic): string[] {
  const baseKeywords = ['AI', 'artificial intelligence', 'machine learning', 'technology', 'explained simply'];
  const topicWords = topic.title.toLowerCase().split(' ').filter(word => word.length > 3);
  return [...baseKeywords, ...topicWords, topic.source.toLowerCase()];
}
