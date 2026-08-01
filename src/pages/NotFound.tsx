import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Sparkles } from 'lucide-react';
import { SEO } from '../components/common/SEO';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4 text-center">
      <SEO title="404 Page Not Found | Developer Portfolio" />

      <div className="max-w-md w-full glass-card p-8 rounded-3xl border border-white/15 space-y-6">
        <div className="p-4 rounded-2xl bg-purple-500/20 text-purple-400 w-fit mx-auto border border-purple-500/30">
          <Sparkles className="w-8 h-8" />
        </div>

        <h1 className="text-6xl font-black font-mono gradient-text">404</h1>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-white">Route Not Found</h2>
          <p className="text-xs text-gray-400">
            The page you requested does not exist or has been relocated in the matrix.
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-xs shadow-md"
          >
            <Home className="w-4 h-4" /> Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};
