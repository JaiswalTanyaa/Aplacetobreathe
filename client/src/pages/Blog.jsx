import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = activeCategory === 'All Posts' || post.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const body = post.sections.join(' ').toLowerCase();
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        body.includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-on-background font-body-md antialiased overflow-x-hidden pb-16">
      {/* Ambient Background */}
      <div
        className="ambient-blob absolute top-0 left-[-100px] pointer-events-none"
        style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(236,220,253,0.4) 0%, rgba(251,249,245,0) 70%)', borderRadius: '50%', filter: 'blur(40px)', zIndex: 0 }}
      />
      <div
        className="ambient-blob absolute pointer-events-none"
        style={{ top: '650px', right: '-200px', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(204,234,206,0.3) 0%, rgba(251,249,245,0) 70%)', borderRadius: '50%', filter: 'blur(40px)', zIndex: 0 }}
      />

      <main className="flex-grow pt-10 pb-12 px-6 max-w-container-max mx-auto w-full relative z-10">
        {/* Page Header */}
        <header className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container/50 text-on-secondary-container font-label-md text-xs uppercase tracking-widest mb-4">
            The Breathing Room Blog
          </span>
          <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-3">
            Reflections &amp; Practical Wisdom
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Short, grounded essays on mindfulness, sleep, therapy readiness, and building calmer daily rhythms.
          </p>
        </header>

        {/* Featured Post */}
        {featuredPost && (
          <article className="mb-16">
            <Link
              to={`/blog/${featuredPost.slug}`}
              className="group flex flex-col lg:flex-row gap-10 items-center bg-white rounded-[2rem] p-6 md:p-8 border border-surface-container-high shadow-[0_20px_40px_-15px_rgba(139,168,142,0.15)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-full lg:w-3/5 relative rounded-[1.5rem] overflow-hidden">
                <img
                  className="w-full aspect-[16/10] object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                  alt={featuredPost.imageAlt}
                  src={featuredPost.image}
                />
                <div className="absolute top-5 left-5">
                  <span className="bg-surface/90 backdrop-blur-sm text-primary font-label-md text-xs px-4 py-2 rounded-full shadow-sm">
                    Featured Read
                  </span>
                </div>
              </div>

              <div className="w-full lg:w-2/5 flex flex-col justify-center space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-secondary font-label-md text-xs">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">schedule</span>
                    {featuredPost.readingTime}
                  </span>
                  <span className="text-surface-dim">•</span>
                  <span>{featuredPost.category}</span>
                  <span className="text-surface-dim">•</span>
                  <span>{featuredPost.date}</span>
                </div>
                <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-surface leading-tight group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="pt-4 flex items-center justify-between border-t border-surface-container-high">
                  <p className="font-body-md text-on-surface-variant italic text-sm">
                    {featuredPost.author}
                  </p>
                  <span className="text-primary font-bold text-sm inline-flex items-center gap-1">
                    Read post <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </div>
              </div>
            </Link>
          </article>
        )}

        {/* Search & Category Filter */}
        <section className="mb-12 space-y-6">
          <div className="relative max-w-xl mx-auto">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blog posts by keyword, category, or author..."
              aria-label="Search blog posts"
              className="w-full pl-12 pr-10 py-3.5 bg-white border border-surface-container-high rounded-full font-body-md text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear blog search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full font-label-md text-xs transition-all ${
                  activeCategory === cat
                    ? 'bg-primary-container text-on-primary-container shadow-sm font-bold'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Blog Posts Grid */}
        {filteredPosts.length === 0 ? (
          <section className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-3xl border border-surface-container-high">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl">article</span>
            </div>
            <h2 className="font-headline-lg text-2xl text-on-surface mb-2">No matching blog posts</h2>
            <p className="font-body-md text-on-surface-variant max-w-md mb-6">
              Try a different search term or reset your category filter.
            </p>
            <button
              type="button"
              onClick={() => { setActiveCategory('All Posts'); setSearchQuery(''); }}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Reset Filters
            </button>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-surface-container-high shadow-[0_12px_30px_-10px_rgba(139,168,142,0.12)] flex flex-col hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden relative bg-surface-container">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-xs text-outline mb-3">
                    <span>{post.readingTime}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-headline-md text-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="pt-4 border-t border-surface-container flex items-center justify-between text-xs">
                    <span className="font-semibold text-on-surface truncate max-w-[170px]">{post.author}</span>
                    <span className="inline-flex items-center gap-1 text-primary font-bold">
                      Read <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
