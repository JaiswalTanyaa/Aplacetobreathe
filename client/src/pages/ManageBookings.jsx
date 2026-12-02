import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

const AdminSidebar = ({ active }) => (
  <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low shadow-[4px_0_24px_rgba(139,168,142,0.05)] z-50 flex-col py-8 gap-2">
    <div className="px-6 mb-8">
      <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Admin Panel</h1>
      <p className="text-xs text-on-surface-variant/70 uppercase tracking-widest font-semibold mt-1">Management Console</p>
    </div>
    <nav className="flex-1 space-y-1">
      {[
        { icon: 'dashboard', label: 'Dashboard', to: '/admin' },
        { icon: 'event_available', label: 'Bookings', to: '/admin/bookings' },
        { icon: 'group', label: 'Therapists', to: '/admin/therapists' },
        { icon: 'edit_note', label: 'Content', to: '/admin/content' },
        { icon: 'analytics', label: 'Submissions', to: '/admin/submissions' },
      ].map((item) => (
        <Link
          key={item.label}
          to={item.to}
          className={`mx-2 px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${active === item.label ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant hover:bg-surface-variant/50'}`}
        >
          <span className="material-symbols-outlined">{item.icon}</span>
          <span className="font-body-md">{item.label}</span>
        </Link>
      ))}
    </nav>
    <div className="mt-auto px-4">
      <Link to="/" className="p-4 bg-surface-container rounded-2xl flex items-center gap-3 hover:bg-surface-container-high transition-colors">
        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80"
            alt="Admin"
          />
        </div>
        <div>
          <p className="text-sm font-bold">Admin Profile</p>
          <p className="text-xs text-on-surface-variant">View Site →</p>
        </div>
      </Link>
    </div>
  </aside>
);

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [pending, setPending] = useState([
    {
      id: 'req-1',
      name: 'Elena Richardson',
      session: 'Private Healing Session',
      time: 'Oct 12, 10:00 AM',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80',
    },
    {
      id: 'req-2',
      name: 'Marcus Chen',
      session: 'Group Workshop: Foundations',
      time: 'Oct 15, 04:30 PM',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80',
    },
  ]);
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    api.getBookings().then((data) => {
      if (Array.isArray(data)) setBookings(data);
    }).catch(() => {});
  }, []);

  const handleDecision = async (reqItem, approve) => {
    setPending((prev) => prev.filter((p) => p.id !== reqItem.id));
    if (approve) {
      try {
        const created = await api.createBooking({
          clientName: reqItem.name,
          clientEmail: `${reqItem.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
          therapistName: reqItem.session,
          sessionType: 'Video Call',
          date: '2026-12-10',
          timeSlot: '10:00 AM',
        });
        setBookings((prev) => [created, ...prev]);
      } catch {
        // Ignore error
      }
    }
  };

  const handleCancel = async (id) => {
    try {
      await api.cancelBooking(id);
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch {
      // Ignore error
    }
  };

  const visibleBookings = bookings.filter((b) => {
    if (filterType === 'All') return true;
    return (b.sessionType || '').toLowerCase().includes(filterType.toLowerCase());
  });

  return (
    <div className="bg-background text-on-background font-body-md selection:bg-secondary-container min-h-screen">
      <AdminSidebar active="Bookings" />

      <main className="md:ml-64 min-h-screen relative overflow-hidden">
        <header className="px-6 pt-12 pb-8 flex flex-wrap justify-between items-end gap-4">
          <div>
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-background">Manage Bookings</h2>
            <p className="text-on-surface-variant text-body-lg max-w-xl mt-2">
              Oversee upcoming sessions, coordinate schedules, and nurture the community through seamless booking management.
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/consultation"
              className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md flex items-center gap-2 hover:opacity-90 transition-opacity shadow-md"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              New Session
            </Link>
          </div>
        </header>

        <div className="px-6 pb-20 grid grid-cols-12 gap-6">
          {/* Pending Approvals */}
          <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-secondary-container/20 backdrop-blur-md rounded-[32px] p-8 border border-outline-variant/30 flex-1">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline-md text-headline-md text-on-secondary-container">Pending Approvals</h3>
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">{pending.length}</span>
              </div>
              {pending.length === 0 ? (
                <p className="text-sm text-on-surface-variant">All requests reviewed.</p>
              ) : (
                <div className="space-y-4">
                  {pending.map((reqItem) => (
                    <div key={reqItem.id} className="bg-white/80 p-5 rounded-2xl shadow-sm border border-outline-variant/10">
                      <div className="flex items-start gap-4">
                        <img className="w-12 h-12 rounded-full object-cover shrink-0" src={reqItem.img} alt={reqItem.name} />
                        <div className="flex-1">
                          <p className="font-bold text-sm">{reqItem.name}</p>
                          <p className="text-xs text-on-surface-variant">{reqItem.session}</p>
                          <div className="flex items-center gap-2 mt-2 text-[10px] text-primary font-semibold">
                            <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                            {reqItem.time}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button
                          type="button"
                          onClick={() => handleDecision(reqItem, true)}
                          className="flex-1 bg-primary text-on-primary py-2 rounded-xl text-xs font-bold hover:opacity-90"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDecision(reqItem, false)}
                          className="flex-1 bg-surface-container py-2 rounded-xl text-xs font-bold hover:bg-surface-variant"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Upcoming Sessions Table */}
          <section className="col-span-12 lg:col-span-8 bg-surface-container-low rounded-[32px] p-8 border border-outline-variant/20">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <h3 className="font-headline-md text-headline-md">Upcoming Sessions List</h3>
              <div className="flex gap-2">
                {['All', 'Video', 'In-Person'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilterType(f)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                      filterType === f
                        ? 'bg-white text-primary border-primary/30 shadow-sm'
                        : 'bg-white/50 text-on-surface-variant border-outline-variant/10'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest border-b border-outline-variant/20">
                    <th className="pb-4 font-semibold">Client</th>
                    <th className="pb-4 font-semibold">Session / Guide</th>
                    <th className="pb-4 font-semibold">Date &amp; Time</th>
                    <th className="pb-4 font-semibold">Status</th>
                    <th className="pb-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {visibleBookings.map((row) => (
                    <tr key={row._id} className="hover:bg-white/40 transition-colors">
                      <td className="py-5">
                        <p className="font-bold text-sm">{row.clientName}</p>
                        <p className="text-xs text-on-surface-variant">{row.clientEmail}</p>
                      </td>
                      <td className="py-5 text-sm text-on-surface-variant">{row.therapistName}</td>
                      <td className="py-5">
                        <p className="text-sm font-bold">{row.date}</p>
                        <p className="text-xs text-on-surface-variant">{row.timeSlot}</p>
                      </td>
                      <td className="py-5">
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {row.status || 'Confirmed'}
                        </span>
                      </td>
                      <td className="py-5 text-right">
                        <button
                          type="button"
                          onClick={() => handleCancel(row._id)}
                          className="p-2 hover:bg-white rounded-lg transition-colors text-error text-xs font-bold"
                          title="Cancel booking"
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

      <footer className="md:ml-64 bg-surface-container border-t border-outline-variant/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 py-14 max-w-container-max mx-auto">
          <div>
            <h2 className="font-headline-lg text-headline-lg font-bold text-primary">A Place to Breathe</h2>
            <p className="mt-4 text-on-surface-variant text-body-md leading-relaxed">Nurturing emotional refuge through digital tranquility and mindful connection.</p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-on-surface uppercase tracking-widest text-xs">Resources</h4>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md hover:underline" to="/about">Mission</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md hover:underline" to="/community">Community Guidelines</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md hover:underline" to="/workshops">Workshops</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-on-surface uppercase tracking-widest text-xs">Legal</h4>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md hover:underline" to="/privacy">Privacy Policy</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-body-md hover:underline" to="/about">Terms of Service</Link>
            <Link className="text-primary font-bold text-body-md hover:underline" to="/crisis">Crisis Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
