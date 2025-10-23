'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AdminPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const generatePost = async () => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/generate-post', {
        method: 'POST',
      });

      const data = await response.json();

      if (data.success) {
        setMessage(`Post generated successfully: "${data.post.title}"`);
      } else {
        setError('Failed to generate post');
      }
    } catch (err) {
      setError('Error generating post: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/" className="text-indigo-600 hover:text-indigo-800 font-medium">
            ← Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Panel</h1>
          
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Generate New Post</h2>
              <p className="text-gray-600 mb-4">
                Click the button below to manually generate a new blog post. 
                Posts are automatically generated daily at 10:00 AM.
              </p>
              
              <button
                onClick={generatePost}
                disabled={loading}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Generating...' : 'Generate Post Now'}
              </button>
            </div>

            {message && (
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                {message}
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <div className="border-t pt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Scheduling Info</h2>
              <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg">
                <p className="font-medium mb-2">Automatic Daily Posts</p>
                <p className="text-sm">
                  The system is configured to automatically generate and publish a new post 
                  every day at 10:00 AM using Vercel Cron Jobs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
