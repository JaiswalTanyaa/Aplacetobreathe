import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

const INITIAL_ITEMS = [
  {
    id: 'c1',
    img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80',
    badge: 'Free',
    badgeStyle: 'bg-primary/90 text-white',
    tag: 'Workshops',
    tagDate: 'Thursdays 6 PM',
    tagIcon: 'event',
    title: 'Ocean Breath & Vagal Grounding',
    desc: 'A guided session focusing on somatic techniques to regulate the nervous system during stressful moments.',
    statusText: 'Scheduled',
  },
  {
    id: 'c2',
    img: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&auto=format&fit=crop&q=80',
    badge: 'Free',
    badgeStyle: 'bg-primary/90 text-white',
    tag: 'Articles',
    tagDate: '7 min read',
    tagIcon: 'schedule',
    title: 'Breaking the Worry Loop',
    desc: 'Evidence-based cognitive reframing and sensory grounding for everyday anxiety.',
    statusText: 'Published',
    to: '/articles/breaking-the-worry-loop',
  },
  {
    id: 'c3',
    img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop&q=80',
    badge: 'Open',
    badgeStyle: 'bg-white/90 text-primary',
    tag: 'Activities',
    tagDate: '45 spots left',
    tagIcon: 'group',
    title: 'Morning Flow & Reflection',
    desc: 'Start your day with gentle movement and intention-setting journaling to find your inner balance.',
    statusText: 'Upcoming',
  },
];

export default function ManageContentEvents() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTag, setNewTag] = useState('Workshops');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesTab = activeTab === 'All' || item.tag === activeTab;
      const matchesQuery =
        !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [items, activeTab, searchQuery]);

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;
    setItems((prev) => [
      {
        id: `c-${Date.now()}`,
        img: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=600&auto=format&fit=crop&q=80',
        badge: 'Free',
        badgeStyle: 'bg-primary/90 text-white',
        tag: newTag,
        tagDate: 'Just Added',
        tagIcon: 'event',
        title: newTitle.trim(),
        desc: newDesc.trim(),
        statusText: 'Published',
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewDesc('');
    setCreateOpen(false);
  };

  return (
    <div className="font-body-md text-body-md antialiased bg-background overflow-x-hidden min-h-screen">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container-low shadow-[4px_0_24px_rgba(139,168,142,0.05)] py-8 gap-2 z-40">
          <div className="px-6 mb-8">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Admin Panel</h1>
            <p className="text-on-surface-variant text-sm opacity-70">Management Console</p>
          </div>
          <nav className="flex-1 space-y-1">
            {[
              { icon: 'dashboard', label: 'Dashboard', to: '/admin' },
              { icon: 'event_available', label: 'Bookings', to: '/admin/bookings' },
              { icon: 'group', label: 'Therapists', to: '/admin/therapists' },
              { icon: 'edit_note', label: 'Content', to: '/admin/content', active: true },
              { icon: 'analytics', label: 'Submissions', to: '/admin/submissions' },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={`flex items-center mx-2 px-4 py-3 rounded-xl transition-colors ${item.active ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-variant/50'}`}
              >
                <span className="material-symbols-outlined mr-3">{item.icon}</span>
                <span className="font-body-md">{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-auto px-4">
            <Link
              to="/"
              className="w-full bg-primary text-on-primary py-3 rounded-full font-label-md flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined mr-2">open_in_new</span>
              View Site
            </Link>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 md:ml-64 p-6">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <nav className="flex text-sm text-outline mb-2">
                <Link to="/admin" className="hover:text-primary">Management</Link>
                <span className="mx-2">/</span>
                <span className="text-primary font-semibold">Content &amp; Events</span>
              </nav>
              <h2 className="font-headline-xl text-3xl md:text-headline-xl text-on-surface">Manage Library</h2>
            </div>
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="text-white px-8 py-4 rounded-full font-label-md flex items-center justify-center shadow-lg hover:scale-[1.02] transition-transform"
              style={{ background: '#F4A261' }}
            >
              <span className="material-symbols-outlined mr-2 text-xl">add</span>
              CREATE NEW
            </button>
          </header>

          {/* Tabs & Filters */}
          <section className="mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between border-b border-outline-variant/30 pb-4 gap-6">
              <div className="flex gap-6 flex-wrap">
                {['All', 'Workshops', 'Articles', 'Activities'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative font-headline-md pb-2 transition-colors ${activeTab === tab ? 'text-primary' : 'text-outline hover:text-on-surface'}`}
                  >
                    {tab}
                    {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full" />}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-surface-container border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-body-md placeholder:text-outline-variant outline-none"
                    placeholder="Search content..."
                    type="text"
                  />
                </div>
                <div className="flex bg-surface-container p-1 rounded-2xl">
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-xl ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-outline'}`}
                  >
                    <span className="material-symbols-outlined">grid_view</span>
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-xl ${viewMode === 'list' ? 'bg-white shadow-sm text-primary' : 'text-outline'}`}
                  >
                    <span className="material-symbols-outlined">list</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Content Cards Grid / List */}
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-4'}>
            {filteredItems.map((card) => (
              <div
                key={card.id}
                className={`bg-white rounded-[28px] overflow-hidden border border-outline-variant/20 shadow-sm ${
                  viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'sm:w-48 h-40 sm:h-auto' : 'h-48'}`}>
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  <div className={`absolute top-4 right-4 ${card.badgeStyle} backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase`}>
                    {card.badge}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-medium">{card.tag}</span>
                      <span className="text-outline text-xs flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">{card.tagIcon}</span>
                        {card.tagDate}
                      </span>
                    </div>
                    <h3 className="font-headline-md text-on-surface mb-2">{card.title}</h3>
                    <p className="text-on-surface-variant text-sm mb-4">{card.desc}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                    <span className="text-sm font-medium text-primary">{card.statusText}</span>
                    <div className="flex gap-2">
                      {card.to && (
                        <Link to={card.to} className="p-2 text-outline hover:text-primary" title="View">
                          <span className="material-symbols-outlined">visibility</span>
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(card.id)}
                        className="p-2 text-outline hover:text-error transition-colors"
                        title="Delete"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <footer className="w-full mt-20 border-t border-outline-variant/20 pt-12 pb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-headline-lg text-headline-lg font-bold text-primary mb-2">A Place to Breathe</h3>
                <p className="text-on-surface-variant text-sm">Dedicated to safe, accessible emotional wellbeing.</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li><Link className="text-on-surface-variant hover:text-primary hover:underline" to="/about">Mission</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary hover:underline" to="/privacy">Privacy Policy</Link></li>
                <li><Link className="text-on-surface-variant hover:text-primary hover:underline" to="/articles">Articles</Link></li>
                <li><Link className="text-primary font-bold hover:underline" to="/crisis">Crisis Support</Link></li>
              </ul>
              <p className="text-sm text-outline">© {new Date().getFullYear()} A Place to Breathe.</p>
            </div>
          </footer>
        </main>
      </div>

      {createOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setCreateOpen(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-headline-md text-xl font-bold mb-4">Create Content Item</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <select
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm"
              >
                <option>Workshops</option>
                <option>Articles</option>
                <option>Activities</option>
              </select>
              <input
                type="text"
                required
                placeholder="Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Short description..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm resize-none"
              />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setCreateOpen(false)} className="px-5 py-2 rounded-full border text-sm">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-bold">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
