import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function AdminDashboard() {
  const [health, setHealth] = useState(null);
  const [bookingsCount, setBookingsCount] = useState(0);
  const [therapistsCount, setTherapistsCount] = useState(0);
  const [range, setRange] = useState('Last 7 Days');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    api.getHealth().then(setHealth).catch(() => {});
    api.getBookings().then((b) => Array.isArray(b) && setBookingsCount(b.length)).catch(() => {});
    api.getTherapists().then((t) => Array.isArray(t) && setTherapistsCount(t.length)).catch(() => {});
  }, []);

  const handleDownloadReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      range,
      databaseConnected: health?.database?.connected || false,
      bookingsCount,
      therapistsCount,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sanctuary-admin-report.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setNotice('Admin report downloaded.');
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen relative overflow-x-hidden">
      <div
        className="organic-blob w-[500px] h-[500px] bg-secondary-container rounded-full absolute pointer-events-none"
        style={{ top: '-12rem', left: '-12rem', filter: 'blur(80px)', opacity: 0.4, zIndex: 0 }}
      />
      <div
        className="organic-blob w-[400px] h-[400px] bg-primary-fixed rounded-full absolute pointer-events-none"
        style={{ top: '50%', right: '-6rem', filter: 'blur(80px)', opacity: 0.4, zIndex: 0 }}
      />

      <style>{`
        .glass-card {
          background: rgba(255,255,255,0.65);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.6);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .glass-card:hover { transform: translateY(-4px); }
      `}</style>

      {/* Side Nav */}
      <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low shadow-[4px_0_24px_rgba(139,168,142,0.05)] flex-col py-8 gap-2 z-50">
        <div className="px-6 mb-10">
          <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Admin Panel</h1>
          <p className="text-on-surface-variant/70 text-sm">Management Console</p>
        </div>
        <nav className="flex-1 space-y-1">
          <Link to="/admin" className="bg-primary-container text-on-primary-container rounded-xl mx-2 px-4 py-3 flex items-center gap-3">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-body-md">Dashboard</span>
          </Link>
          <Link to="/admin/bookings" className="text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined">event_available</span>
            <span className="font-body-md">Bookings</span>
          </Link>
          <Link to="/admin/therapists" className="text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined">group</span>
            <span className="font-body-md">Therapists</span>
          </Link>
          <Link to="/admin/content" className="text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined">edit_note</span>
            <span className="font-body-md">Content</span>
          </Link>
          <Link to="/admin/submissions" className="text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined">analytics</span>
            <span className="font-body-md">Submissions</span>
          </Link>
        </nav>
        <div className="px-4 mt-auto">
          <Link
            to="/"
            className="w-full py-3 bg-secondary-container text-on-secondary-container rounded-full font-label-md flex items-center justify-center gap-2 hover:opacity-80 transition-opacity"
          >
            <span className="material-symbols-outlined text-sm">visibility</span>
            View Site
          </Link>
          <div className="mt-6 flex items-center gap-3 px-2">
            <img
              className="w-10 h-10 rounded-full object-cover border-2 border-primary-container"
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80"
              alt="Admin Profile"
            />
            <div>
              <p className="text-sm font-semibold text-on-surface">Admin Profile</p>
              <p className="text-xs text-on-surface-variant">System Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 p-6 max-w-container-max mx-auto min-h-screen relative z-10">
        {/* Header */}
        <header className="flex flex-wrap justify-between items-end gap-4 mb-10 pt-6">
          <div>
            <h2 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary mb-2">Welcome back, Admin.</h2>
            <p className="text-body-lg text-on-surface-variant">Here is a snapshot of the sanctuary today.</p>
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleDownloadReport}
              className="px-6 py-2 rounded-full border border-outline-variant text-primary font-label-md hover:bg-surface-container transition-colors"
            >
              Download Report
            </button>
            <Link
              to="/admin/content"
              className="px-6 py-2 rounded-full bg-primary text-on-primary font-label-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              New Event
            </Link>
          </div>
        </header>

        {notice && (
          <div role="status" className="mb-6 px-4 py-2.5 rounded-xl bg-primary-fixed/50 text-on-primary-fixed text-sm font-semibold">
            {notice}
          </div>
        )}

        {/* Metrics Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="glass-card p-8 rounded-[32px] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-container/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">group</span>
              </div>
              <span className="text-primary font-bold text-sm">Active</span>
            </div>
            <p className="text-on-surface-variant font-label-md uppercase tracking-wider mb-1">Therapists</p>
            <h3 className="text-headline-lg font-headline-lg text-on-surface">{therapistsCount || 4}</h3>
          </div>

          <div className="glass-card p-8 rounded-[32px] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">calendar_month</span>
              </div>
              <span className="text-secondary font-bold text-sm">Live</span>
            </div>
            <p className="text-on-surface-variant font-label-md uppercase tracking-wider mb-1">Bookings</p>
            <h3 className="text-headline-lg font-headline-lg text-on-surface">{bookingsCount}</h3>
          </div>

          <div className="glass-card p-8 rounded-[32px] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined">event</span>
              </div>
              <span className="text-tertiary font-bold text-sm">Scheduled</span>
            </div>
            <p className="text-on-surface-variant font-label-md uppercase tracking-wider mb-1">Workshops</p>
            <h3 className="text-headline-lg font-headline-lg text-on-surface">4</h3>
          </div>

          <div className="glass-card p-8 rounded-[32px] border-2 border-tertiary/20 shadow-sm bg-tertiary-fixed/10">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-2xl bg-error-container flex items-center justify-center text-error">
                <span className="material-symbols-outlined">pending_actions</span>
              </div>
              <div className="px-2 py-1 bg-error/10 text-error rounded text-[10px] font-bold">QUEUE</div>
            </div>
            <p className="text-on-surface-variant font-label-md uppercase tracking-wider mb-1">Pending Submissions</p>
            <h3 className="text-headline-lg font-headline-lg text-on-surface">3</h3>
            <Link to="/admin/submissions" className="mt-4 text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              Review all <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </Link>
          </div>
        </section>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <section className="lg:col-span-2 glass-card rounded-[32px] overflow-hidden p-8">
            <div className="flex justify-between items-center mb-8">
              <h4 className="font-headline-md text-headline-md text-on-surface">Community Pulse</h4>
              <select
                value={range}
                onChange={(e) => setRange(e.target.value)}
                className="bg-surface-container-low border-none rounded-full text-sm font-label-md text-on-surface-variant px-4 py-2 ring-1 ring-outline-variant/30"
              >
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors">
                <img
                  className="w-12 h-12 rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80"
                  alt="Sarah Jenkins"
                />
                <div className="flex-1">
                  <h5 className="font-semibold text-on-surface">Sarah Jenkins</h5>
                  <p className="text-sm text-on-surface-variant">Completed "Ocean Breath" Workshop</p>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-label-md text-outline">12 mins ago</span>
                  <span className="text-[10px] px-2 py-0.5 bg-primary-container/20 text-primary rounded-full">Success</span>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-secondary font-bold">MK</div>
                <div className="flex-1">
                  <h5 className="font-semibold text-on-surface">Marcus Kane</h5>
                  <p className="text-sm text-on-surface-variant">Requested 1-on-1 Guided Support</p>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-label-md text-outline">45 mins ago</span>
                  <span className="text-[10px] px-2 py-0.5 bg-error-container text-error rounded-full">Priority</span>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors">
                <img
                  className="w-12 h-12 rounded-full object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&auto=format&fit=crop&q=80"
                  alt="Leo Davids"
                />
                <div className="flex-1">
                  <h5 className="font-semibold text-on-surface">Leo Davids</h5>
                  <p className="text-sm text-on-surface-variant">Posted in "Stories of Hope" Circle</p>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-label-md text-outline">2 hours ago</span>
                  <span className="text-[10px] px-2 py-0.5 bg-outline-variant/40 text-on-surface-variant rounded-full">Engagement</span>
                </div>
              </div>
            </div>
            <Link
              to="/admin/submissions"
              className="block text-center w-full mt-8 py-3 text-primary font-semibold hover:bg-primary/5 rounded-2xl transition-all"
            >
              View All Activity
            </Link>
          </section>

          <aside className="space-y-6">
            <div className="bg-primary-container p-8 rounded-[32px] text-on-primary-container relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-headline-md text-headline-md mb-2">System Health</h4>
                <p className="text-sm opacity-90 mb-6">
                  {health?.database?.connected
                    ? 'MongoDB Atlas connected and healthy.'
                    : 'Running in resilient memory fallback mode.'}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-on-primary-container animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest">Servers Operational</span>
                </div>
                <Link
                  to="/admin/bookings"
                  className="block text-center w-full py-3 bg-on-primary-container text-primary-container rounded-full font-bold text-sm"
                >
                  Manage Bookings
                </Link>
              </div>
            </div>

            <div className="glass-card p-8 rounded-[32px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-semibold text-on-surface">Live Now</h4>
                <span className="w-2 h-2 rounded-full bg-error animate-ping" />
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-surface-container rounded-2xl">
                  <p className="text-xs font-bold text-secondary uppercase mb-1">Workshop</p>
                  <h5 className="font-semibold text-on-surface mb-2">Morning Mindfulness</h5>
                  <div className="flex justify-between text-xs text-on-surface-variant">
                    <span>34 Participants</span>
                    <span>12:30 - 13:30</span>
                  </div>
                </div>
                <Link
                  to="/admin/content"
                  className="p-4 border border-outline-variant rounded-2xl border-dashed flex flex-col items-center justify-center py-6 hover:bg-surface-container-low transition-colors"
                >
                  <span className="material-symbols-outlined text-outline mb-2">add_circle</span>
                  <p className="text-sm text-outline font-medium">Add Quick Session</p>
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <footer className="w-full mt-20 border-t border-outline-variant/10 pt-10 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-headline-lg text-headline-lg font-bold text-primary mb-4">A Place to Breathe</h3>
              <p className="text-on-surface-variant text-sm max-w-xs">Admin Console for management of the digital sanctuary and emotional refuge platform.</p>
            </div>
            <div className="flex gap-12">
              <div className="space-y-4">
                <p className="font-bold text-on-surface">Platform</p>
                <ul className="space-y-2 text-sm text-on-surface-variant">
                  <li><Link className="hover:text-primary transition-colors" to="/about">Mission</Link></li>
                  <li><Link className="hover:text-primary transition-colors" to="/privacy">Privacy Policy</Link></li>
                  <li><Link className="hover:text-primary transition-colors" to="/about">Terms of Service</Link></li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="font-bold text-on-surface">Support</p>
                <ul className="space-y-2 text-sm text-on-surface-variant">
                  <li><Link className="hover:text-primary transition-colors text-primary font-bold" to="/crisis">Crisis Support</Link></li>
                  <li><Link className="hover:text-primary transition-colors" to="/help">Help Center</Link></li>
                </ul>
              </div>
            </div>
            <div className="md:text-right">
              <p className="text-on-surface-variant text-sm">© {new Date().getFullYear()} A Place to Breathe.<br />Your safe space for healing.</p>
            </div>
          </div>
        </footer>
      </main>

      <Link
        to="/crisis"
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center group hover:scale-110 transition-transform active:scale-95 z-[60]"
        style={{ background: '#F4A261', color: '#fff' }}
        title="Crisis Support"
        aria-label="Crisis Support"
      >
        <span className="material-symbols-outlined text-3xl group-hover:animate-pulse">emergency_share</span>
      </Link>
    </div>
  );
}
