import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function Progress() {
  const [activeChart, setActiveChart] = useState('Weekly');
  const [bookings, setBookings] = useState([]);
  const [quizSummary, setQuizSummary] = useState(null);
  const [mindfulMins, setMindfulMins] = useState(0);
  const { user } = useAuth();

  const displayName = user?.name || user?.email?.split('@')[0] || 'User';
  const avatarInitial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    try {
      const savedMins = Number(localStorage.getItem('breathe_mindful_mins') || 0);
      setMindfulMins(savedMins);
      const savedQuiz = localStorage.getItem('breathe_quiz_score');
      if (savedQuiz) setQuizSummary(JSON.parse(savedQuiz));
    } catch {
      // Ignore storage errors
    }

    if (user) {
      api.getBookings()
        .then((data) => {
          if (Array.isArray(data)) setBookings(data);
        })
        .catch(() => {});
    }
  }, [user]);

  const chartLabels =
    activeChart === 'Weekly'
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : ['Week 1', 'Week 2', 'Week 3', 'Week 4'];

  const chartPath =
    activeChart === 'Weekly'
      ? 'M0,150 Q100,140 150,110 T300,100 T450,70 T600,80 T800,40'
      : 'M0,165 Q150,120 260,130 T520,75 T800,30';

  return (
    <div className="relative overflow-x-hidden pb-16">
      {/* Organic Background Blobs */}
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '-256px', left: '-256px',
          width: '500px', height: '500px', background: '#4a654e',
          borderRadius: '50%', zIndex: 0, filter: 'blur(60px)', opacity: 0.15,
        }}
      />
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', bottom: 0, right: '-128px',
          width: '400px', height: '400px', background: '#655974',
          borderRadius: '50%', zIndex: 0, filter: 'blur(60px)', opacity: 0.15,
        }}
      />

      <div className="flex max-w-7xl mx-auto">
        {/* Side Navigation */}
        <aside className="hidden md:flex flex-col w-64 shrink-0 py-8 gap-2 border-r border-outline-variant/10 bg-surface-container-low/70 rounded-r-3xl my-6">
          <div className="px-6 mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full border-2 border-primary/20 bg-primary flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {avatarInitial}
              </div>
              <div>
                <p className="font-bold text-on-surface text-sm">{displayName}</p>
                <p className="text-on-surface-variant text-xs">Personal Dashboard</p>
              </div>
            </div>
          </div>

          <nav className="flex flex-col gap-1 px-2">
            <Link to="/" className="flex items-center gap-3 text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl transition-all">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-body-md text-body-md">Home</span>
            </Link>
            <div className="flex items-center gap-3 bg-primary-container text-on-primary-container rounded-xl mx-2 px-4 py-3 shadow-sm">
              <span className="material-symbols-outlined">analytics</span>
              <span className="font-body-md text-body-md">My Progress</span>
            </div>
            <Link to="/journal" className="flex items-center gap-3 text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl transition-all">
              <span className="material-symbols-outlined">edit_note</span>
              <span className="font-body-md text-body-md">Journal</span>
            </Link>
            <Link to="/quiz" className="flex items-center gap-3 text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl transition-all">
              <span className="material-symbols-outlined">quiz</span>
              <span className="font-body-md text-body-md">Wellbeing Quiz</span>
            </Link>
            <Link to="/community" className="flex items-center gap-3 text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl transition-all">
              <span className="material-symbols-outlined">group</span>
              <span className="font-body-md text-body-md">Community</span>
            </Link>
            <Link to="/consultation" className="flex items-center gap-3 text-on-surface-variant mx-2 px-4 py-3 hover:bg-surface-variant/50 rounded-xl transition-all">
              <span className="material-symbols-outlined">settings</span>
              <span className="font-body-md text-body-md">Settings</span>
            </Link>
          </nav>

          <div className="mt-auto px-6 pt-6">
            <Link to="/explore" className="block w-full text-center bg-primary text-on-primary py-3 rounded-full font-label-md text-label-md transition-transform hover:scale-[1.02] active:scale-95">
              Explore Activities
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-10 relative z-10">
          <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-primary mb-2">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>lock</span>
                <span className="font-label-md text-label-md uppercase tracking-widest opacity-70">Private Space</span>
              </div>
              <h1 className="font-headline-xl text-3xl md:text-headline-xl text-on-surface mb-2">
                Welcome back, {displayName}.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                This is your personal space. Your journey, at your own pace.
              </p>
            </div>
          </header>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Mood & Energy Chart */}
            <section
              className="lg:col-span-8 rounded-[32px] p-8 shadow-sm"
              style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(8px)', border: '1px solid rgba(139,168,142,0.1)' }}
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-headline-md text-headline-md">Mood &amp; Energy Trend</h3>
                <div className="flex gap-2">
                  {['Weekly', 'Monthly'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setActiveChart(t)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        activeChart === t
                          ? 'bg-primary/10 text-primary'
                          : 'text-on-surface-variant hover:bg-surface-variant'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-64 w-full relative">
                <svg className="w-full h-full drop-shadow-lg" viewBox="0 0 800 200">
                  <defs>
                    <linearGradient id="lineGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#8BA88E" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#8BA88E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={chartPath} fill="none" stroke="#8BA88E" strokeLinecap="round" strokeWidth="4" />
                  <path d={`${chartPath} V200 H0 Z`} fill="url(#lineGradient)" />
                  <circle cx="150" cy="110" r="5" fill="#8BA88E" />
                  <circle cx="450" cy="70" r="5" fill="#8BA88E" />
                  <circle cx="800" cy={activeChart === 'Weekly' ? 40 : 30} r="6" fill="#4a654e" />
                </svg>
              </div>

              <div className="flex justify-between mt-4 text-on-surface-variant font-label-md opacity-60">
                {chartLabels.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </section>

            {/* Milestones */}
            <section
              className="lg:col-span-4 rounded-[32px] p-8 shadow-sm h-full"
              style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(8px)', border: '1px solid rgba(139,168,142,0.1)' }}
            >
              <h3 className="font-headline-md text-headline-md mb-6">Milestones</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-tertiary-fixed text-3xl">self_care</span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-base">Mindful Minutes</h4>
                    <p className="text-xs text-on-surface-variant">{mindfulMins} breathing cycles logged</p>
                  </div>
                </div>

                <Link to="/quiz" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center transition-transform group-hover:scale-105">
                    <span className="material-symbols-outlined text-on-secondary-fixed text-3xl">psychology</span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-base group-hover:text-primary transition-colors">Wellbeing Quiz</h4>
                    <p className="text-xs text-on-surface-variant">
                      {quizSummary
                        ? `Last score: ${quizSummary.score}/${quizSummary.total}`
                        : 'Take the 10-question check-in'}
                    </p>
                  </div>
                </Link>

                <Link to="/journal" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center transition-transform group-hover:scale-105">
                    <span className="material-symbols-outlined text-on-primary-fixed text-3xl">edit_note</span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-base group-hover:text-primary transition-colors">Private Journal</h4>
                    <p className="text-xs text-on-surface-variant">Reflect at your own pace</p>
                  </div>
                </Link>
              </div>
            </section>

            {/* Upcoming Sessions */}
            <section
              className="lg:col-span-5 rounded-[32px] p-8 shadow-sm"
              style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(8px)', border: '1px solid rgba(139,168,142,0.1)' }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headline-md text-headline-md">Upcoming</h3>
                <Link to="/my-bookings" className="text-xs font-bold text-primary hover:underline">
                  Manage
                </Link>
              </div>
              {bookings.length > 0 ? (
                <div className="space-y-3">
                  {bookings.slice(0, 3).map((b) => (
                    <div key={b._id} className="p-4 rounded-2xl bg-surface-container-low">
                      <p className="font-bold text-sm text-on-surface">{b.therapistName}</p>
                      <p className="text-xs text-primary font-semibold">{b.date} · {b.timeSlot}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <span className="material-symbols-outlined text-4xl text-outline-variant mb-3">event_upcoming</span>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">No upcoming sessions yet.</p>
                  <Link
                    to="/consultation"
                    className="text-primary font-label-md text-label-md hover:underline flex items-center gap-1"
                  >
                    Book a session
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              )}
            </section>

            {/* Therapist Notes & Homework */}
            <section
              className="lg:col-span-7 rounded-[32px] p-8 shadow-sm"
              style={{ background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(8px)', border: '1px solid rgba(139,168,142,0.1)' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="material-symbols-outlined text-primary">description</span>
                <h3 className="font-headline-md text-headline-md">Recommended Reading &amp; Exercises</h3>
              </div>
              <div className="space-y-4">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Explore evidence-based articles and guided breathwork while preparing for your next session.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/articles"
                    className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold hover:opacity-90"
                  >
                    Read Articles
                  </Link>
                  <Link
                    to="/consultation"
                    className="px-6 py-2.5 rounded-full border border-primary text-primary text-xs font-bold hover:bg-primary/5"
                  >
                    Book a Session
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
