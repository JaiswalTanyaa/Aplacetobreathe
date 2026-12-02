import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function ManageTherapists() {
  const [therapists, setTherapists] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newSpecialty, setNewSpecialty] = useState('');
  const [newRate, setNewRate] = useState('100');

  useEffect(() => {
    api.getTherapists().then((data) => {
      if (Array.isArray(data)) setTherapists(data);
    }).catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return therapists.filter((t) => {
      if (!q) return true;
      return (
        t.name?.toLowerCase().includes(q) ||
        t.title?.toLowerCase().includes(q) ||
        (t.specialties || []).join(' ').toLowerCase().includes(q)
      );
    });
  }, [therapists, searchQuery]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim() || !newTitle.trim()) return;
    try {
      const created = await api.createTherapist({
        name: newName.trim(),
        title: newTitle.trim(),
        specialties: newSpecialty ? newSpecialty.split(',').map((s) => s.trim()).filter(Boolean) : ['Mindfulness'],
        bio: 'Dedicated sanctuary clinician supporting emotional resilience and calm.',
        hourlyRate: Number(newRate) || 100,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
        availability: ['Tomorrow 2:00 PM'],
      });
      setTherapists((prev) => [created, ...prev]);
      setNewName('');
      setNewTitle('');
      setNewSpecialty('');
      setAddOpen(false);
    } catch {
      // Ignore transient error
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteTherapist(id);
      setTherapists((prev) => prev.filter((t) => t._id !== id));
    } catch {
      // Ignore transient error
    }
  };

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen" style={{ overflowX: 'hidden' }}>
      {/* Sidebar */}
      <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low flex-col py-8 gap-2 shadow-[4px_0_24px_rgba(139,168,142,0.05)] z-40">
        <div className="px-6 mb-10">
          <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Admin Panel</h1>
          <p className="text-on-surface-variant text-sm opacity-70">Management Console</p>
        </div>
        <nav className="flex-grow">
          {[
            { icon: 'dashboard', label: 'Dashboard', to: '/admin' },
            { icon: 'event_available', label: 'Bookings', to: '/admin/bookings' },
            { icon: 'group', label: 'Therapists', to: '/admin/therapists', active: true },
            { icon: 'edit_note', label: 'Content', to: '/admin/content' },
            { icon: 'analytics', label: 'Submissions', to: '/admin/submissions' },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 mx-2 px-4 py-3 rounded-xl transition-colors ${item.active ? 'bg-primary-container text-on-primary-container font-semibold' : 'text-on-surface-variant hover:bg-surface-variant/50'}`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="px-4 mt-auto">
          <Link
            to="/"
            className="block text-center w-full bg-primary text-on-primary py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            View Site
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="md:ml-64 min-h-screen p-6 max-w-container-max">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h2 className="font-headline-xl text-3xl md:text-headline-xl text-primary mb-2">Manage Therapists</h2>
            <p className="text-on-surface-variant max-w-2xl">Review and update the profiles of our healing partners.</p>
          </div>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all"
          >
            <span className="material-symbols-outlined">add</span>
            <span className="font-semibold">Add New Therapist</span>
          </button>
        </header>

        {/* Filter Bar */}
        <div className="bg-surface/50 backdrop-blur-md py-4 mb-6 flex items-center gap-4">
          <div className="relative flex-grow">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-full pl-12 pr-6 py-3 focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant outline-none"
              placeholder="Search by name or specialty..."
              type="text"
            />
          </div>
        </div>

        {/* Therapist Table */}
        <div className="bg-surface-container-lowest rounded-[2rem] shadow-sm overflow-hidden border border-outline-variant/20">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-low/50 border-b border-outline-variant/10 text-left">
                  <th className="px-6 py-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider">Therapist</th>
                  <th className="px-6 py-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider">Focus Areas</th>
                  <th className="px-6 py-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider">Pricing</th>
                  <th className="px-6 py-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {filtered.map((t) => (
                  <tr key={t._id} className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <img
                          className="w-12 h-12 rounded-full object-cover"
                          src={t.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80'}
                          alt={t.name}
                        />
                        <div>
                          <p className="font-bold text-on-surface">{t.name}</p>
                          <p className="text-xs text-on-surface-variant">{t.title}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-wrap gap-2">
                        {(t.specialties || []).map((tag) => (
                          <span key={tag} className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-semibold text-on-surface">${t.hourlyRate} <span className="text-xs text-outline font-normal">/ session</span></p>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(t._id)}
                        className="p-2 text-outline hover:text-error hover:bg-error/10 rounded-lg transition-all"
                        title="Remove"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="md:ml-64 mt-16 bg-surface-container py-12 px-6">
        <div className="max-w-container-max mx-auto flex flex-wrap justify-between items-center gap-4 text-sm text-on-surface-variant">
          <div className="flex gap-6">
            <Link className="hover:text-primary" to="/about">Mission</Link>
            <Link className="hover:text-primary" to="/privacy">Privacy Policy</Link>
            <Link className="text-primary font-bold" to="/crisis">Crisis Support</Link>
          </div>
          <p>© {new Date().getFullYear()} A Place to Breathe.</p>
        </div>
      </footer>

      {addOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setAddOpen(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-headline-md text-xl font-bold mb-4">Add New Therapist</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Full name & credentials (e.g. Dr. Samira Patel, PsyD)"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Role / Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm"
              />
              <input
                type="text"
                placeholder="Specialties (comma separated)"
                value={newSpecialty}
                onChange={(e) => setNewSpecialty(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm"
              />
              <input
                type="number"
                placeholder="Hourly rate ($)"
                value={newRate}
                onChange={(e) => setNewRate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm"
              />
              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setAddOpen(false)} className="px-5 py-2 rounded-full border text-sm">Cancel</button>
                <button type="submit" className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-bold">Add Therapist</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
