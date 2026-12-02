import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ARTICLES, getArticleBySlug } from '../data/articles';

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setReadProgress(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">article</span>
        <h1 className="font-headline-lg text-3xl text-on-surface mb-3">Article Not Found</h1>
        <p className="text-on-surface-variant mb-6 max-w-md">
          We couldn’t find the article you were looking for. Explore our full evidence-based library instead.
        </p>
        <Link
          to="/articles"
          className="px-8 py-3 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Back to Articles
        </Link>
      </div>
    );
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const wordCount = article.sections
    .flatMap((s) => [s.heading, ...s.paragraphs])
    .join(' ')
    .trim()
    .split(/\s+/).length;

  return (
    <div className="relative min-h-screen bg-background text-on-background pb-20">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-surface-variant w-full z-[60]">
        <div
          className="h-full bg-primary transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <article className="max-w-3xl mx-auto px-6 pt-10">
        {/* Back link */}
        <Link
          to="/articles"
          className="inline-flex items-center gap-2 text-primary font-label-md text-sm hover:underline mb-8"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to All Articles
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-label-md text-secondary mb-4">
          <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
            {article.category}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">schedule</span>
            {article.readingTime}
          </span>
          <span>•</span>
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{article.date}</span>
        </div>

        {/* Title */}
        <h1 className="font-headline-xl text-3xl md:text-5xl font-bold text-on-surface leading-tight mb-6">
          {article.title}
        </h1>

        {/* Author */}
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-surface-container-high">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">
            {article.author.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-sm text-on-surface">{article.author}</p>
            <p className="text-xs text-on-surface-variant">{article.authorRole}</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="rounded-[2rem] overflow-hidden mb-10 shadow-md border border-surface-container-high aspect-[16/9]">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Lead Excerpt */}
        <p className="font-body-lg text-lg md:text-xl text-on-surface-variant leading-relaxed mb-10 italic border-l-4 border-primary pl-5">
          {article.excerpt}
        </p>

        {/* Article Sections */}
        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-headline-lg text-2xl font-bold text-on-surface">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Sources & References */}
        <section className="mt-14 bg-surface-container-low rounded-3xl p-8 border border-outline-variant/30">
          <h3 className="font-headline-md text-lg font-bold text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">verified</span>
            Sources &amp; Reputable References
          </h3>
          <ul className="space-y-3">
            {article.sources.map((src) => (
              <li key={src.url} className="text-sm text-on-surface-variant flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-base mt-0.5 shrink-0">open_in_new</span>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Related Articles */}
        <section className="mt-16 pt-12 border-t border-surface-container-high">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline-lg text-2xl font-bold text-on-surface">Continue Reading</h3>
            <Link to="/quiz" className="text-sm font-bold text-primary hover:underline">
              Take the Wellness Quiz →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/articles/${item.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-surface-container-high p-4 hover:-translate-y-1 transition-all"
              >
                <div className="aspect-[16/10] rounded-xl overflow-hidden mb-3">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider">{item.category}</span>
                <h4 className="font-headline-md text-sm font-bold text-on-surface mt-1 group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
