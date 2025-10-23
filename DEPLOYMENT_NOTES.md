# Deployment Notes

## Current Status

The application has been successfully deployed to Vercel at: https://agentic-6224f00d.vercel.app

## Working Features

- ✅ Homepage with blog post listing
- ✅ Individual post detail pages
- ✅ Admin panel UI
- ✅ SEO optimization (meta tags, descriptions, keywords)
- ✅ Responsive design with Tailwind CSS
- ✅ Vercel Cron Job configuration (vercel.json)

## Known Limitations

### File System Storage Issue

The current implementation uses file-based JSON storage (`posts/` directory) which works perfectly in local development but has limitations in Vercel's serverless environment:

- Vercel's serverless functions have a **read-only filesystem**
- Posts generated locally are included in the deployment and display correctly
- The `/api/generate-post` and `/api/cron` endpoints cannot write new posts in production

### Solution for Production

To make the post generation work in production, you need to integrate a database. Here are recommended options:

#### Option 1: Vercel Postgres (Recommended)
```bash
# Install Vercel Postgres
npm install @vercel/postgres

# Update lib/posts.ts to use Postgres instead of filesystem
```

#### Option 2: Supabase
```bash
# Install Supabase client
npm install @supabase/supabase-js

# Update lib/posts.ts to use Supabase
```

#### Option 3: MongoDB Atlas
```bash
# Install MongoDB driver
npm install mongodb

# Update lib/posts.ts to use MongoDB
```

## Environment Variables Needed

Add these to your Vercel project settings:

```
CRON_SECRET=your-secure-random-string-here
DATABASE_URL=your-database-connection-string (if using database)
```

## Cron Job Setup

The cron job is configured in `vercel.json` to run daily at 10:00 AM UTC:

```json
{
  "crons": [
    {
      "path": "/api/cron",
      "schedule": "0 10 * * *"
    }
  ]
}
```

Make sure to:
1. Set the `CRON_SECRET` environment variable in Vercel
2. The cron job will automatically call `/api/cron` with the authorization header

## Testing Locally

The application works perfectly in local development:

```bash
npm run dev
```

Then visit:
- http://localhost:3000 - Homepage
- http://localhost:3000/admin - Admin panel (generate posts manually)
- http://localhost:3000/post/[slug] - Individual posts

## Next Steps

1. Choose a database solution (Vercel Postgres recommended)
2. Update `lib/posts.ts` to use the database
3. Set up environment variables in Vercel
4. Test post generation in production
5. Monitor cron job execution in Vercel dashboard

## Architecture

The application follows a clean architecture:

- **Frontend**: Next.js 16 with App Router, Tailwind CSS
- **Content Generation**: ELI5 content generator with SEO optimization
- **Storage**: File-based (local) → needs database (production)
- **Scheduling**: Vercel Cron Jobs
- **Deployment**: Vercel with automatic builds

## Support

For questions or issues, refer to:
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
