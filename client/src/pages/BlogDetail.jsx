import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts';

export default function BlogDetail() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">article</span>
        <h1 className="font-headline-lg text-3xl text-on-surface mb-3">Blog Post Not Found</h1>
        <p className="text-on-surface-variant mb-6 max-w-md">
          This post may have moved. Browse all reflections in The Breathing Room Blog.
        </p>
        <Link
          to="/blog"
          className="px-8 py-3 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const morePosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-on-background pb-20">
      <article className="max-w-3xl mx-auto px-6 pt-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary font-label-md text-sm hover:underline mb-8"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back to The Breathing Room Blog
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs font-label-md text-secondary mb-4">
          <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">{post.category}</span>
          <span>{post.readingTime}</span>
          <span>•</span>
          <span>{post.date}</span>
        </div>

        <h1 className="font-headline-xl text-3xl md:text-5xl font-bold text-on-surface leading-tight mb-6">
          {post.title}
        </h1>

        <p className="text-sm font-semibold text-on-surface-variant mb-8 pb-6 border-b border-surface-container-high">
          By {post.author}
        </p>

        <div className="rounded-[2rem] overflow-hidden mb-10 shadow-md border border-surface-container-high aspect-[16/9]">
          <img src={post.image} alt={post.imageAlt} className="w-full h-full object-cover" />
        </div>

        <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed mb-8 italic border-l-4 border-primary pl-5">
          {post.excerpt}
        </p>

        <div className="space-y-6">
          {post.sections.map((paragraph, idx) => (
            <p key={idx} className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {post.sources?.length > 0 && (
          <section className="mt-12 bg-surface-container-low rounded-3xl p-7 border border-outline-variant/30">
            <h3 className="font-headline-md text-base font-bold text-on-surface mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">verified</span>
              Cited References
            </h3>
            <ul className="space-y-2.5">
              {post.sources.map((src) => (
                <li key={src.url} className="text-sm flex items-start gap-2">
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
        )}

        <section className="mt-14 pt-10 border-t border-surface-container-high">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline-lg text-xl font-bold text-on-surface">More from the Blog</h3>
            <Link to="/articles" className="text-sm font-bold text-primary hover:underline">
              Browse Deep-Dive Articles →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {morePosts.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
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
