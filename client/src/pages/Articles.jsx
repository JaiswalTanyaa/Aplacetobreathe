import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES } from '../data/articles';

const CATEGORIES = [
  'All',
  'Wellness Science',
  'Anxiety & Stress',
  'Sleep & Rest',
  'Mindfulness',
  'Self-Care',
  'Relationships & Boundaries',
];

export default function Articles() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCat = activeCategory === 'All' || article.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const bodyText = article.sections.flatMap((s) => [s.heading, ...s.paragraphs]).join(' ').toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.author.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        bodyText.includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const featured = ARTICLES[0];

  return (
    <div className="relative min-h-screen bg-background text-on-background overflow-x-hidden pb-20">
      {/* Organic Ambient Blobs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(139,168,142,0.18) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(236,220,253,0.35) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />

      <main className="max-w-container-max mx-auto px-6 pt-10 relative z-10">
        {/* Header */}
        <header className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container/25 text-primary font-label-md text-xs uppercase tracking-widest mb-4">
            <span className="material-symbols-outlined text-sm">menu_book</span>
            Evidence-Based Library
          </span>
          <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-4">
            Sanctuary Articles
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            In-depth, clinician-informed guides on nervous system regulation, sleep hygiene, cognitive reframing, and sustainable emotional resilience—complete with peer-reviewed references.
          </p>
        </header>

        {/* Featured Article Banner */}
        {featured && (
          <section className="mb-14">
            <Link
              to={`/articles/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 bg-white rounded-[2rem] overflow-hidden border border-surface-container-high shadow-[0_20px_40px_-15px_rgba(139,168,142,0.14)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="lg:col-span-6 relative overflow-hidden min-h-[260px]">
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-5 left-5 bg-surface/90 backdrop-blur-sm text-primary font-label-md text-xs px-4 py-1.5 rounded-full shadow-sm">
                  Featured Guide
                </span>
              </div>
              <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3 text-xs font-label-md text-secondary mb-3">
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">{featured.category}</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">schedule</span>
                    {featured.readingTime}
                  </span>
                  <span>•</span>
                  <span>{featured.date}</span>
                </div>
                <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="font-body-md text-on-surface-variant mb-6 leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-surface-container-high">
                  <div>
                    <p className="text-sm font-bold text-on-surface">{featured.author}</p>
                    <p className="text-xs text-on-surface-variant">{featured.authorRole}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-primary font-bold text-sm">
                    Read Article
                    <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* Search & Category Filter */}
        <section className="mb-12 space-y-6">
          <div className="relative max-w-xl mx-auto">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles by topic, author, or keyword..."
              aria-label="Search articles"
              className="w-full pl-12 pr-10 py-3.5 bg-white border border-surface-container-high rounded-full font-body-md text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full font-label-md text-xs transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-surface-container-high">
            <span className="material-symbols-outlined text-5xl text-outline-variant mb-3 block">search_off</span>
            <h3 className="font-headline-md text-xl text-on-surface mb-2">No matching articles</h3>
            <p className="text-on-surface-variant text-sm mb-6">Try adjusting your search keywords or selecting a different category.</p>
            <button
              type="button"
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold hover:opacity-90 transition-opacity"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="group bg-white rounded-3xl overflow-hidden border border-surface-container-high shadow-[0_12px_30px_-10px_rgba(139,168,142,0.12)] flex flex-col hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden relative bg-surface-container">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-xs text-outline mb-3">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      {article.readingTime}
                    </span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="font-headline-md text-lg font-bold text-on-surface mb-2 group-hover:text-primary transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-sm text-on-surface-variant mb-6 line-clamp-3 flex-grow">
                    {article.excerpt}
                  </p>

                  <div className="pt-4 border-t border-surface-container flex items-center justify-between text-xs">
                    <span className="font-semibold text-on-surface">{article.author}</span>
                    <span className="inline-flex items-center gap-1 text-primary font-bold">
                      Read <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        )}

        {/* Quiz Cross-Link CTA */}
        <section className="mt-16 bg-secondary-container/35 border border-secondary-container rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-headline-lg text-2xl font-bold text-on-surface mb-2">Want to test what you just read?</h3>
            <p className="text-on-surface-variant text-sm max-w-xl">
              Take our 10-question Mental Wellness &amp; Nervous System Quiz with instant explanations for every answer.
            </p>
          </div>
          <Link
            to="/quiz"
            className="shrink-0 px-8 py-3.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">quiz</span>
            Take the 10-Question Quiz
          </Link>
        </section>
      </main>
    </div>
  );
}
