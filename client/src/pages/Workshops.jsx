import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const WORKSHOPS_LIST = [
  {
    id: 'ws-1',
    title: 'Ocean Breath & Vagal Grounding',
    category: 'Expert Webinars',
    host: 'Dr. Elena Vance, PsyD',
    schedule: 'Thursdays · 6:00 PM EST',
    duration: '45 min',
    spots: '18 spots left',
    description: 'Guided somatic breathwork and slow-exhale techniques to quiet evening anxiety and lower cortisol.',
  },
  {
    id: 'ws-2',
    title: 'Exam Season Calm & Focus Lab',
    category: 'Student Workshops',
    host: 'David Zhao, LCSW',
    schedule: 'Saturdays · 11:00 AM EST',
    duration: '50 min',
    spots: '24 spots left',
    description: 'Practical cognitive reframing and 5-4-3-2-1 grounding strategies built for university and high-school stress.',
  },
  {
    id: 'ws-3',
    title: 'Gentle Listening Circle: Shared Resilience',
    category: 'Peer Support',
    host: 'Marcus Holloway, LMFT & Peer Guides',
    schedule: 'Tuesdays · 7:30 PM EST',
    duration: '60 min',
    spots: 'Open Circle',
    description: 'A warm, moderated peer space to reflect, listen without judgment, and share small wins from your week.',
  },
  {
    id: 'ws-4',
    title: 'Restorative Sleep & Evening Wind-Down',
    category: 'Expert Webinars',
    host: 'Amina Nour, LPC',
    schedule: 'Sundays · 8:00 PM EST',
    duration: '40 min',
    spots: '15 spots left',
    description: 'Evidence-based CBT-I habits to ease nighttime rumination and build a soothing pre-sleep routine.',
  },
];

const filterOptions = ['All Sessions', 'Student Workshops', 'Peer Support', 'Expert Webinars'];

export default function Workshops() {
  const [activeFilter, setActiveFilter] = useState('All Sessions');
  const [searchValue, setSearchValue] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [rsvps, setRsvps] = useState({});
  const [modalMode, setModalMode] = useState(null); // 'speaker' | 'topic' | null
  const [modalName, setModalName] = useState('');
  const [modalEmail, setModalEmail] = useState('');
  const [modalNote, setModalNote] = useState('');
  const [modalSent, setModalSent] = useState(false);
  const { user } = useAuth();

  const filteredWorkshops = useMemo(() => {
    const q = searchValue.trim().toLowerCase();
    return WORKSHOPS_LIST.filter((w) => {
      const matchesCat = activeFilter === 'All Sessions' || w.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        w.title.toLowerCase().includes(q) ||
        w.host.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, searchValue]);

  const toggleRsvp = (id) => {
    setRsvps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openModal = (mode) => {
    setModalMode(mode);
    setModalSent(false);
    setModalName(user?.name || '');
    setModalEmail(user?.email || '');
    setModalNote('');
  };

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!modalNote.trim()) return;
    setModalSent(true);
  };

  return (
    <div className="relative overflow-x-hidden pb-16">
      {/* Organic Background Blobs */}
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '-80px', left: '-80px',
          width: '500px', height: '500px',
          background: '#8ba88e', borderRadius: '50%',
          zIndex: 0, filter: 'blur(60px)', opacity: 0.4,
        }}
      />
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '50%', right: '-80px',
          width: '400px', height: '400px',
          background: '#dd8f50', borderRadius: '50%',
          zIndex: 0, filter: 'blur(60px)', opacity: 0.4,
        }}
      />

      <main className="relative pt-10 pb-12 z-10">
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-6 mb-14 text-center">
          <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4 text-primary">
            Nurturing Growth Together
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto text-on-surface-variant">
            Find your space in our workshops and webinars. Whether you're a student, peer, or seeking expert advice, there's a breath of fresh air waiting for you.
          </p>
        </section>

        {/* Search & Filter Bar */}
        <section className="max-w-container-max mx-auto px-6 mb-12">
          <div
            className="p-6 rounded-xl shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between"
            style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)' }}
          >
            <div
              className="relative w-full md:w-96 transition-transform"
              style={{ transform: searchFocused ? 'scale(1.02)' : 'scale(1)' }}
            >
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input
                type="text"
                placeholder="Search workshops, speakers, or topics..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-full focus:ring-2 focus:ring-primary focus:outline-none transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {filterOptions.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setActiveFilter(f)}
                  className={`px-6 py-2 rounded-full font-label-md text-label-md transition-colors ${
                    activeFilter === f
                      ? 'bg-primary text-white hover:opacity-90'
                      : 'bg-surface-container-high text-on-surface-variant hover:bg-primary-container/20'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Workshop Grid */}
        <section className="max-w-container-max mx-auto px-6">
          {filteredWorkshops.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center bg-white/80 rounded-3xl border border-surface-container-high">
              <span className="material-symbols-outlined text-5xl text-outline-variant mb-3">school</span>
              <h2 className="font-headline-lg text-2xl text-on-surface mb-2">No matching sessions</h2>
              <p className="text-on-surface-variant text-sm mb-6">Try clearing your search or viewing all sessions.</p>
              <button
                type="button"
                onClick={() => { setActiveFilter('All Sessions'); setSearchValue(''); }}
                className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold"
              >
                Show All Sessions
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredWorkshops.map((w) => {
                const reserved = Boolean(rsvps[w.id]);
                return (
                  <article
                    key={w.id}
                    className="bg-white rounded-3xl p-8 border border-surface-container-high shadow-sm flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                          {w.category}
                        </span>
                        <span className="text-xs font-semibold text-primary">{w.spots}</span>
                      </div>
                      <h2 className="font-headline-md text-xl font-bold text-on-surface mb-2">{w.title}</h2>
                      <p className="text-xs font-semibold text-on-surface-variant mb-3">
                        Hosted by {w.host} · {w.duration}
                      </p>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{w.description}</p>
                    </div>

                    <div className="pt-4 border-t border-surface-container flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs font-semibold text-outline flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-base text-primary">event</span>
                        {w.schedule}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleRsvp(w.id)}
                        className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                          reserved
                            ? 'bg-primary-fixed text-on-primary-fixed'
                            : 'bg-primary text-on-primary hover:opacity-90'
                        }`}
                      >
                        <span className="material-symbols-outlined text-sm">
                          {reserved ? 'check_circle' : 'event_available'}
                        </span>
                        {reserved ? 'Spot Reserved' : 'Reserve Spot'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {!user && (
            <div className="mt-10 text-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-primary text-on-primary font-label-md text-label-md px-8 py-3.5 rounded-full hover:bg-primary/90 transition-all shadow-sm"
              >
                <span className="material-symbols-outlined">login</span>
                Sign in to save workshop reminders
              </Link>
            </div>
          )}
        </section>

        {/* Peer Sessions Featured Section */}
        <section className="mt-24 bg-surface-container-low py-20 relative overflow-hidden">
          <div className="max-w-container-max mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-headline-lg text-headline-lg mb-6 text-on-surface">Community-Led Peer Sessions</h2>
              <p className="text-body-lg text-on-surface-variant mb-8 leading-relaxed">
                Sometimes the best healing comes from those who have walked the same path. Our Peer Sessions are informal, safe spaces moderated by trained community volunteers.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'No hierarchy, just humans helping humans.',
                  'Focus on lived experience and shared empathy.',
                  'Always free and open to everyone in the community.',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">eco</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/community"
                className="inline-block px-8 py-4 bg-primary text-white rounded-full font-bold shadow-md hover:-translate-y-0.5 transition-all"
              >
                Explore Community
              </Link>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-primary-container/20 rounded-[2rem] blur-2xl group-hover:blur-3xl transition-all duration-700" />
              <div className="relative h-96 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                <img
                  className="w-full h-full object-cover"
                  alt="Community group sitting peacefully outdoors"
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&auto=format&fit=crop&q=80"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-container-max mx-auto px-6 py-20">
          <div className="bg-surface-container-highest rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full" style={{ filter: 'blur(80px)' }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary rounded-full" style={{ filter: 'blur(80px)' }} />
            </div>
            <h2 className="font-headline-xl text-headline-xl mb-6 relative z-10">Host a Session</h2>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10 relative z-10">
              Are you an expert or a passionate community member? We're always looking for new voices to contribute to our collective breath.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center relative z-10">
              <button
                type="button"
                onClick={() => openModal('speaker')}
                className="px-10 py-4 bg-primary text-white rounded-full font-bold shadow-lg hover:bg-primary/90 transition-all"
              >
                Apply as Speaker
              </button>
              <button
                type="button"
                onClick={() => openModal('topic')}
                className="px-10 py-4 bg-white border border-primary text-primary rounded-full font-bold hover:bg-primary-container/10 transition-all"
              >
                Suggest a Topic
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Speaker / Topic Modal */}
      {modalMode && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setModalMode(null)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-surface-container-high" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-lg text-xl font-bold text-on-surface">
                {modalMode === 'speaker' ? 'Apply as a Speaker' : 'Suggest a Workshop Topic'}
              </h3>
              <button type="button" onClick={() => setModalMode(null)} className="p-2 rounded-full hover:bg-surface-container">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {modalSent ? (
              <div className="py-6 text-center space-y-4">
                <span className="material-symbols-outlined text-5xl text-primary">check_circle</span>
                <p className="font-bold text-on-surface">Thank you for sharing!</p>
                <p className="text-sm text-on-surface-variant">
                  Our workshop coordinators received your submission and will review it gently.
                </p>
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-8 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={modalName}
                  onChange={(e) => setModalName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary"
                />
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={modalEmail}
                  onChange={(e) => setModalEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary"
                />
                <textarea
                  rows={4}
                  required
                  placeholder={modalMode === 'speaker' ? 'Tell us about your session idea and background...' : 'What topic or workshop would help you most?'}
                  value={modalNote}
                  onChange={(e) => setModalNote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none focus:border-primary resize-none"
                />
                <div className="flex justify-end gap-3">
                  <button type="button" onClick={() => setModalMode(null)} className="px-5 py-2.5 rounded-full border border-outline-variant text-sm">
                    Cancel
                  </button>
                  <button type="submit" className="px-7 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold">
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
