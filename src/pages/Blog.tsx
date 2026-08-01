import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Clock, Heart, ArrowRight, Sparkles, Send } from 'lucide-react';
import { blogPosts } from '../data/portfolio';
import { SectionHeader } from '../components/common/SectionHeader';
import { SEO } from '../components/common/SEO';

export const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const allTags = ['All', ...Array.from(new Set(blogPosts.flatMap(p => p.tags)))];

  const filteredPosts = blogPosts.filter(post => {
    const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="relative min-h-screen pt-28 pb-16 space-y-12">
      <SEO 
        title="Technical Articles & Insights | Spring Boot, React 19 & AI RAG"
        description="Software engineering blog posts on Java microservices, RAG architectures, Gemini LLM integrations, and frontend optimization."
      />

      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <SectionHeader
          badge="Engineering Journal"
          title="Technical Articles &"
          gradientText="System Insights"
          subtitle="Deep dives into enterprise Java Spring Boot architectures, generative AI implementation patterns, and reactive React engineering."
        />

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Tag Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-3xl glass-card overflow-hidden border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-600/80 text-white backdrop-blur-md">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-gray-400 font-mono">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-cyan-400" /> {post.readTime}</span>
                    <span>•</span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/10 mt-4">
                <div className="flex items-center gap-2">
                  <img src={post.author.avatar} alt={post.author.name} className="w-6 h-6 rounded-full object-cover" />
                  <span className="text-xs text-gray-300 font-semibold">{post.author.name}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-rose-400 font-mono">
                  <Heart className="w-3.5 h-3.5 fill-rose-400" /> {post.likes}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup Banner */}
        <div className="mt-16 p-8 rounded-3xl glass-panel border border-purple-500/30 text-center space-y-4">
          <Sparkles className="w-8 h-8 mx-auto text-purple-400" />
          <h3 className="text-2xl font-bold text-white">Subscribe to Technical Insights</h3>
          <p className="text-xs text-gray-300 max-w-md mx-auto">
            Get early access to deep-dive articles on Spring Boot 3, RAG systems, and React performance.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              placeholder="Enter your email address..."
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-xs shadow-md shrink-0 flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{subscribed ? 'Subscribed!' : 'Subscribe'}</span>
            </button>
          </form>
        </div>

      </section>
    </div>
  );
};
