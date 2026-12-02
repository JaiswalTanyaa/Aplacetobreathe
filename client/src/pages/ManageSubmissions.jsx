import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_SUBMISSIONS = [
  {
    id: 'sub-1',
    img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&auto=format&fit=crop&q=80',
    imgAlt: 'Forest trail',
    tag: 'Recommendation',
    tagStyle: 'bg-secondary-container text-on-secondary-container',
    meta: '2 hours ago • Submitted by Sarah L.',
    title: '"Breath of the Wild" Guided Walk',
    body: "I noticed we're missing sensory-focused walks for beginners. I've designed a 10-minute session focusing on olfactory and auditory grounding in local parks.",
    status: 'Pending',
  },
  {
    id: 'sub-2',
    icon: 'help_center',
    tag: "Didn't find what I need",
    tagStyle: 'bg-tertiary-fixed text-on-tertiary-fixed',
    meta: '5 hours ago • Anonymous User',
    title: 'Postpartum breathing resources',
    body: 'I was looking for short breathing exercises tailored for high-anxiety moments during night-time infant care.',
    status: 'Pending',
  },
  {
    id: 'sub-3',
    img: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400&auto=format&fit=crop&q=80',
    imgAlt: 'Lavender sprig',
    tag: 'Recommendation',
    tagStyle: 'bg-secondary-container text-on-secondary-container',
    meta: '1 day ago • Submitted by Dr. Elena Vance',
    title: 'Lavender Micro-Meditation Series',
    body: 'A set of three 2-minute meditations designed for workplace burnout with rhythmic breathing cues.',
    status: 'Pending',
  },
];

export default function ManageSubmissions() {
  const [items, setItems] = useState(INITIAL_SUBMISSIONS);
  const [filterTag, setFilterTag] = useState('All');

  const updateStatus = (id, nextStatus) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item)));
  };

  const visibleItems = items.filter((item) => filterTag === 'All' || item.tag === filterTag);
  const pendingCount = items.filter((i) => i.status === 'Pending').length;

  return (
    <div className="bg-background text-on-surface antialiased min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex-col py-8 gap-2 shadow-[4px_0_24px_rgba(139,168,142,0.05)] z-40">
        <div className="px-6 mb-8">
          <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Admin Panel</h1>
          <p className="text-on-surface-variant/70 text-sm font-body-md">Management Console</p>
        </div>
        <nav className="flex flex-col gap-1 px-2">
          {[
            { icon: 'dashboard', label: 'Dashboard', to: '/admin' },
            { icon: 'event_available', label: 'Bookings', to: '/admin/bookings' },
            { icon: 'group', label: 'Therapists', to: '/admin/therapists' },
            { icon: 'edit_note', label: 'Content', to: '/admin/content' },
            { icon: 'analytics', label: 'Submissions', to: '/admin/submissions', active: true },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`mx-2 px-4 py-3 rounded-xl flex items-center gap-3 transition-colors duration-200 ${item.active ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-variant/50'}`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-body-md">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="mt-auto px-4">
          <Link
            to="/"
            className="w-full bg-primary text-on-primary py-3 rounded-full font-label-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">open_in_new</span>
            View Site
          </Link>
        </div>
      </aside>

      <main className="md:ml-64 min-h-screen relative">
        <section className="px-6 pt-12 pb-8 max-w-container-max mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-headline-xl text-3xl md:text-headline-xl text-primary mb-4">Content Submissions</h2>
            <p className="font-body-lg text-on-surface-variant">
              Review and manage user-submitted recommendations and feedback inquiries.
            </p>
          </div>
          <div className="bg-surface-container-high px-4 py-2 rounded-full flex items-center gap-2 self-start">
            <span className="material-symbols-outlined text-primary">pending</span>
            <span className="font-label-md text-on-surface">{pendingCount} Pending</span>
          </div>
        </section>

        <section className="px-6 pb-20 max-w-container-max mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="font-headline-md text-headline-md text-on-surface">Submissions Queue</h3>
            <div className="flex gap-2">
              {['All', 'Recommendation', "Didn't find what I need"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setFilterTag(tag)}
                  className={`px-4 py-2 rounded-full border text-xs font-label-md transition-colors ${
                    filterTag === tag ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant hover:bg-surface-variant'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {visibleItems.map((sub) => (
              <article key={sub.id} className="bg-white/80 p-8 rounded-[2rem] border border-outline-variant/20 shadow-sm">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-surface-container-high flex items-center justify-center">
                    {sub.img ? (
                      <img className="w-full h-full object-cover" src={sub.img} alt={sub.imgAlt} />
                    ) : (
                      <span className="material-symbols-outlined text-tertiary text-4xl">{sub.icon}</span>
                    )}
                  </div>
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-label-md ${sub.tagStyle}`}>{sub.tag}</span>
                      <span className="text-outline text-sm">{sub.meta}</span>
                      <span className="ml-auto px-3 py-1 rounded-full bg-surface-container text-xs font-bold">{sub.status}</span>
                    </div>
                    <h4 className="font-headline-md text-xl text-on-surface mb-2">{sub.title}</h4>
                    <p className="font-body-md text-on-surface-variant mb-6 leading-relaxed">{sub.body}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateStatus(sub.id, 'Approved')}
                        className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold hover:opacity-90 flex items-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStatus(sub.id, 'Archived')}
                        className="px-6 py-2.5 rounded-full border border-outline-variant text-on-surface-variant text-xs font-bold hover:bg-surface-container"
                      >
                        Archive
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="w-full bg-surface-container mt-12 border-t border-outline-variant/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-14 max-w-container-max mx-auto">
            <div>
              <h5 className="font-headline-lg text-headline-lg font-bold text-primary mb-2">A Place to Breathe</h5>
              <p className="font-body-md text-on-surface-variant text-sm">Admin moderation console.</p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <Link className="text-on-surface-variant hover:text-primary" to="/privacy">Privacy Policy</Link>
              <Link className="text-on-surface-variant hover:text-primary" to="/about">About &amp; Guidelines</Link>
              <Link className="text-primary font-bold" to="/crisis">Crisis Support</Link>
            </div>
            <p className="text-sm text-outline md:text-right">© {new Date().getFullYear()} A Place to Breathe.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
