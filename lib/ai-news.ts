export interface NewsSource {
  name: string;
  url: string;
}

export const NEWS_SOURCES: NewsSource[] = [
  { name: "OpenAI", url: "https://openai.com/news" },
  { name: "Google DeepMind", url: "https://deepmind.google/discover/blog/" },
  { name: "Anthropic", url: "https://www.anthropic.com/news" },
  { name: "Meta AI", url: "https://ai.meta.com/blog/" },
  { name: "Hugging Face", url: "https://huggingface.co/blog" },
];

export interface AITopic {
  title: string;
  source: string;
  summary: string;
}

export async function fetchLatestAINews(): Promise<AITopic[]> {
  const topics: AITopic[] = [
    {
      title: "New AI Model Learns Like a Child",
      source: "OpenAI",
      summary: "Researchers have developed an AI that learns by watching and copying, just like how kids learn from their parents."
    },
    {
      title: "AI That Understands Your Feelings",
      source: "Google DeepMind",
      summary: "A new AI can tell if you're happy, sad, or confused by looking at your face and listening to your voice."
    },
    {
      title: "Robot Friends That Help at Home",
      source: "Meta AI",
      summary: "Smart robots are being trained to help with chores like folding laundry and organizing toys."
    },
    {
      title: "AI Drawing Assistant for Everyone",
      source: "Anthropic",
      summary: "A new tool helps people create beautiful artwork by simply describing what they want to see."
    },
    {
      title: "Teaching Computers to Be Kind",
      source: "Hugging Face",
      summary: "Scientists are working on making AI systems that are helpful, honest, and friendly to everyone."
    }
  ];

  return topics;
}

export function selectTrendingTopic(topics: AITopic[]): AITopic {
  const randomIndex = Math.floor(Math.random() * topics.length);
  return topics[randomIndex];
}
