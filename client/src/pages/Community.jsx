import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

const TOPICS = [
  { label: 'All', display: 'All Stories', dot: null },
  { label: 'Stories of Hope', display: 'Stories of Hope', dot: 'bg-primary' },
  { label: 'Anxiety & Grounding', display: 'Anxiety & Grounding', dot: 'bg-secondary' },
  { label: 'Gratitude Circle', display: 'Gratitude Circle', dot: 'bg-tertiary' },
  { label: 'Daily Reflections', display: 'Daily Reflections', dot: 'bg-outline' },
  { label: 'Mindful Living', display: 'Mindful Living', dot: 'bg-primary-container' },
];

export default function Community() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Stories of Hope');
  const [author, setAuthor] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.getCommunityPosts(activeCategory)
      .then((data) => {
        if (active) {
          setPosts(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [activeCategory]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setFormError('Please provide both a title and your story.');
      return;
    }

    setSubmitting(true);
    setFormError('');
    try {
      const created = await api.createCommunityPost({
        title: title.trim(),
        content: content.trim(),
        category,
        author: author.trim() || 'Kind Soul',
      });
      if (activeCategory === 'All' || activeCategory === category) {
        setPosts((prev) => [created, ...prev]);
      } else {
        setActiveCategory('All');
      }
      setTitle('');
      setContent('');
      setAuthor('');
      setComposerOpen(false);
    } catch (err) {
      setFormError(err.message || 'Unable to publish post.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (id) => {
    try {
      const res = await api.likePost(id);
      setPosts((prev) => prev.map((p) => (p._id === id ? { ...p, likes: res.likes } : p)));
    } catch {
      // Ignore transient like error
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen relative overflow-x-hidden pb-20 md:pb-12">
      {/* Ambient Background Blobs */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          background: '#b0ceb2', width: '500px', height: '500px',
          top: '-100px', left: '-200px', filter: 'blur(80px)', opacity: 0.4, zIndex: 0,
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          background: '#ecdcfd', width: '400px', height: '400px',
          top: '40%', right: '-150px', filter: 'blur(80px)', opacity: 0.4, zIndex: 0,
        }}
      />

      <style>{`
        .card-ambient-shadow { box-shadow: 0 20px 20px 0 rgba(139,168,142,0.05); }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Main Content Canvas */}
      <main className="pt-10 pb-16 px-6 max-w-container-max mx-auto relative z-10">
        {/* Header Section */}
        <section className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-surface-container-high px-4 py-2 rounded-full mb-4">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
              <span className="font-label-md text-label-md text-on-surface-variant">Anonymous Moderated Space</span>
            </div>
            <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-primary mb-4">
              Your Safe Space for Shared Stories
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Connect with others who understand. Read, share, and support one another in a protected environment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setComposerOpen(true)}
            className="bg-primary hover:bg-surface-tint text-on-primary font-label-md text-label-md px-6 py-3 rounded-full transition-all card-ambient-shadow flex items-center justify-center gap-2 shrink-0 self-start md:self-auto w-full md:w-auto"
          >
            <span className="material-symbols-outlined">edit</span>
            New Post
          </button>
        </section>

        {/* Moderation Notice */}
        <div className="bg-secondary-fixed/50 border border-secondary-fixed-dim/50 rounded-xl p-6 mb-12 flex items-start gap-4 card-ambient-shadow">
          <div className="bg-surface rounded-full p-2 text-secondary shrink-0">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
          </div>
          <div>
            <h3 className="font-headline-md text-headline-md text-on-secondary-container mb-2" style={{ fontSize: '18px' }}>
              Community Guidelines
            </h3>
            <p className="font-body-md text-body-md text-on-secondary-fixed-variant">
              This is a kind, anonymous space. Real names and phone numbers are hidden for your privacy. Treat every story with gentleness and respect.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar — Desktop */}
          <aside className="hidden md:block md:col-span-3 space-y-2 sticky top-[100px] self-start">
            <h4 className="font-label-md text-label-md text-outline uppercase tracking-wider mb-4 px-4">Topics</h4>
            {TOPICS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => setActiveCategory(topic.label)}
                className={`w-full text-left px-4 py-3 rounded-xl font-body-md text-sm transition-colors flex items-center gap-2.5 ${
                  activeCategory === topic.label
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-variant/50'
                }`}
              >
                {topic.dot && <span className={`w-2 h-2 rounded-full ${topic.dot}`} />}
                <span>{topic.display}</span>
              </button>
            ))}
          </aside>

          {/* Categories — Mobile Horizontal Scroll */}
          <div className="md:hidden col-span-1 flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {TOPICS.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => setActiveCategory(topic.label)}
                className={`px-5 py-2 rounded-full font-label-md text-xs whitespace-nowrap shrink-0 ${
                  activeCategory === topic.label
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container text-on-surface-variant border border-surface-dim/50'
                }`}
              >
                {topic.display}
              </button>
            ))}
          </div>

          {/* Feed */}
          <div className="col-span-1 md:col-span-9 space-y-6">
            {loading ? (
              <div className="py-16 text-center text-on-surface-variant">Loading community stories…</div>
            ) : posts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-surface-container-high">
                <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-5xl">forum</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3">No posts in this topic yet</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
                  Be the first to share your story. This is a safe, anonymous space — your words might be exactly what someone else needs to hear.
                </p>
                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="bg-primary text-on-primary font-label-md text-label-md px-10 py-4 rounded-full hover:bg-primary/90 transition-all shadow-sm flex items-center gap-2"
                >
                  <span className="material-symbols-outlined">edit</span>
                  Write the First Post
                </button>
              </div>
            ) : (
              posts.map((post) => (
                <article
                  key={post._id}
                  className="bg-white rounded-3xl p-7 border border-surface-container-high shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-container/40 text-primary flex items-center justify-center font-bold text-sm">
                        {(post.author || 'K').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-on-surface">{post.author || 'Kind Soul'}</p>
                        <p className="text-xs text-outline">{post.badge || 'Member'}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>

                  <h2 className="font-headline-md text-xl font-bold text-on-surface">{post.title}</h2>
                  <p className="text-on-surface-variant leading-relaxed">{post.content}</p>

                  <div className="pt-3 border-t border-surface-container flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleLike(post._id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:bg-primary/10 px-3 py-1.5 rounded-full transition-colors"
                    >
                      <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                      <span>Send Warmth ({post.likes || 0})</span>
                    </button>
                    <Link to="/stories" className="text-xs font-semibold text-on-surface-variant hover:text-primary">
                      Read Stories of Hope →
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </main>

      {/* New Post Modal */}
      {composerOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setComposerOpen(false)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-surface-container-high" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headline-lg text-2xl font-bold text-on-surface">Share Your Story</h2>
              <button type="button" onClick={() => setComposerOpen(false)} className="p-2 rounded-full hover:bg-surface-container">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {formError && (
              <div role="alert" className="mb-4 p-3 rounded-xl bg-error-container text-on-error-container text-xs">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1" htmlFor="post-author">
                  Display Name (Optional — stays anonymous)
                </label>
                <input
                  id="post-author"
                  type="text"
                  placeholder="Kind Soul"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1" htmlFor="post-category">
                  Topic
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary"
                >
                  {TOPICS.filter((t) => t.label !== 'All').map((t) => (
                    <option key={t.label} value={t.label}>{t.display}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1" htmlFor="post-title">
                  Title
                </label>
                <input
                  id="post-title"
                  type="text"
                  required
                  placeholder="A gentle headline..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1" htmlFor="post-content">
                  Your Story
                </label>
                <textarea
                  id="post-content"
                  rows={4}
                  required
                  placeholder="Share what's on your heart..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="px-6 py-2.5 rounded-full border border-outline-variant text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold hover:opacity-90 disabled:opacity-60"
                >
                  {submitting ? 'Publishing…' : 'Publish Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
