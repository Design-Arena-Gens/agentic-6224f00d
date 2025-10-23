# 🤖 AI for Humans

An autonomous blogging platform that publishes daily AI news articles explained in simple, easy-to-understand language.

## Features

- **Daily Automated Posts**: Automatically generates and publishes one AI article every day at 10:00 AM
- **ELI5 Content**: All articles explain complex AI concepts as if explaining to a 5-year-old
- **SEO Optimized**: Each post includes meta titles, descriptions, and keywords
- **Clean Design**: Modern, responsive UI built with Next.js and Tailwind CSS
- **Admin Panel**: Manual post generation capability at `/admin`

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel with Cron Jobs
- **Content Storage**: File-based JSON storage

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file:
   ```
   CRON_SECRET=your-secret-key-here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Usage

### Automatic Daily Posts

Posts are automatically generated daily at 10:00 AM via Vercel Cron Jobs. The cron job calls `/api/cron` which:
1. Fetches latest AI news topics
2. Selects a trending topic
3. Generates an ELI5 blog post
4. Saves it to the posts directory

### Manual Post Generation

Visit `/admin` to manually trigger post generation for testing or immediate publishing.

### API Endpoints

- `POST /api/generate-post` - Manually generate a new post
- `GET /api/cron` - Cron endpoint for scheduled posts (requires authorization)

## Project Structure

```
├── app/
│   ├── page.tsx              # Home page with post listing
│   ├── post/[slug]/          # Individual post pages
│   ├── admin/                # Admin panel
│   └── api/
│       ├── generate-post/    # Manual post generation
│       └── cron/             # Scheduled post generation
├── lib/
│   ├── posts.ts              # Post management utilities
│   ├── ai-news.ts            # AI news fetching
│   └── content-generator.ts  # ELI5 content generation
└── posts/                    # Generated posts (JSON files)
```

## Deployment

The app is configured for Vercel deployment with automatic cron jobs:

```bash
vercel deploy --prod
```

Make sure to set the `CRON_SECRET` environment variable in your Vercel project settings.

## License

MIT
