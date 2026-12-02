import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    setLoading(true);
    api.getBookings()
      .then((data) => {
        if (active) {
          setBookings(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to load bookings.');
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [user]);

  const handleCancel = async (id) => {
    setCancellingId(id);
    setError('');
    try {
      await api.cancelBooking(id);
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      setError(err.message || 'Could not cancel booking.');
    } finally {
      setCancellingId(null);
    }
  };

  /* ── Auth Gate: not logged in ─────────────────────────────────────────── */
  if (!user) {
    return (
      <div className="relative min-h-[80vh] bg-background text-on-background antialiased overflow-x-hidden flex items-center justify-center px-6 py-16">
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ background: '#cceace', width: '600px', height: '600px', top: '-100px', left: '-150px', filter: 'blur(100px)', opacity: 0.4, zIndex: 0 }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{ background: '#ecdcfd', width: '500px', height: '500px', bottom: '20%', right: '-100px', filter: 'blur(100px)', opacity: 0.4, zIndex: 0 }}
        />

        <div className="text-center max-w-md relative z-10">
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-5xl">calendar_month</span>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-on-surface mb-3">Your Bookings Await</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            Sign in to see your upcoming sessions, manage your schedule, and pick up right where you left off.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full hover:bg-primary/90 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">login</span>
              Sign In to View Bookings
            </Link>
            <Link
              to="/join"
              className="border border-primary text-primary font-label-md text-label-md px-8 py-4 rounded-full hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">person_add</span>
              Create an Account
            </Link>
          </div>
          <p className="text-on-surface-variant text-sm mt-8 opacity-70">
            No account yet? It's free and takes less than a minute.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background text-on-background antialiased overflow-x-hidden pb-16">
      <div
        className="absolute rounded-full pointer-events-none"
        style={{ background: '#cceace', width: '600px', height: '600px', top: '-100px', left: '-150px', filter: 'blur(100px)', opacity: 0.4, zIndex: 0 }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{ background: '#ecdcfd', width: '500px', height: '500px', bottom: '20%', right: '-100px', filter: 'blur(100px)', opacity: 0.4, zIndex: 0 }}
      />

      <main className="pt-12 pb-10 px-6 max-w-container-max mx-auto flex flex-col gap-12 relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-on-surface mb-2">
              My Bookings
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Take your time reviewing your schedule. This space is designed to help you manage your journey at your own pace.
            </p>
          </div>
          <Link
            to="/therapists"
            className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full hover:bg-primary/90 transition-all shadow-sm flex items-center gap-2 shrink-0"
          >
            <span className="material-symbols-outlined">add</span>
            Book New Session
          </Link>
        </header>

        {/* Gentle Policy Note */}
        <section className="bg-surface-container-low rounded-xl p-6 border border-surface-variant/50 flex items-start gap-4">
          <span className="material-symbols-outlined text-primary mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
          <div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              <strong className="font-semibold text-on-surface">We understand plans change.</strong> Please let us know 24 hours in advance if you can, so we can adjust our schedule gently. There are no penalties for taking the time you need.
            </p>
          </div>
        </section>

        {error && (
          <div role="alert" className="p-4 rounded-2xl bg-error-container text-on-error-container text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center text-on-surface-variant">
            <span className="material-symbols-outlined animate-spin text-4xl text-primary mb-2 block">progress_activity</span>
            Loading your bookings…
          </div>
        ) : bookings.length === 0 ? (
          <section className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-5xl">event_available</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3">No sessions booked yet</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
              Your upcoming sessions will appear here once you book one. Take the first gentle step — we're here with you.
            </p>
            <Link
              to="/consultation"
              className="bg-primary text-on-primary font-label-md text-label-md px-10 py-4 rounded-full hover:bg-primary/90 transition-all shadow-sm flex items-center gap-2"
            >
              <span className="material-symbols-outlined">add</span>
              Book Your First Session
            </Link>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-3xl p-6 border border-surface-container-high shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-bold">
                      {booking.status || 'Confirmed'}
                    </span>
                    <span className="text-xs text-outline font-medium">{booking.sessionType}</span>
                  </div>
                  <h3 className="font-headline-md text-xl font-bold text-on-surface mb-1">
                    {booking.therapistName}
                  </h3>
                  <p className="text-sm text-primary font-semibold mb-2">
                    {booking.date} · {booking.timeSlot}
                  </p>
                  {booking.notes && (
                    <p className="text-sm text-on-surface-variant italic bg-surface-container-low p-3 rounded-xl">
                      "{booking.notes}"
                    </p>
                  )}
                </div>
                <div className="pt-4 border-t border-surface-container flex items-center justify-between">
                  <span className="text-xs text-on-surface-variant">
                    Booked for {booking.clientName}
                  </span>
                  <button
                    type="button"
                    disabled={cancellingId === booking._id}
                    onClick={() => handleCancel(booking._id)}
                    className="text-xs font-bold text-error hover:underline disabled:opacity-50"
                  >
                    {cancellingId === booking._id ? 'Cancelling…' : 'Cancel Session'}
                  </button>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
