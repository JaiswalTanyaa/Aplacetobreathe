import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Privacy() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [statusMsg, setStatusMsg] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleExportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      account: user || { mode: 'guest' },
      mindfulMinutesLogged: Number(localStorage.getItem('breathe_mindful_mins') || 0),
      lastQuizResult: (() => {
        try {
          const raw = localStorage.getItem('breathe_quiz_score');
          return raw ? JSON.parse(raw) : null;
        } catch {
          return null;
        }
      })(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'a-place-to-breathe-data-export.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatusMsg('Your personal data export has been downloaded.');
  };

  const handleDeleteAccount = () => {
    logout();
    try {
      localStorage.removeItem('breathe_mindful_mins');
      localStorage.removeItem('breathe_quiz_score');
      sessionStorage.clear();
    } catch {
      // Ignore storage errors
    }
    setConfirmDelete(false);
    setStatusMsg('Your local session and data have been cleared.');
    setTimeout(() => navigate('/'), 1500);
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen relative overflow-x-hidden pb-16">
      {/* Organic Background Blobs */}
      <div
        className="blob-bg bg-secondary-container/40 absolute pointer-events-none"
        style={{ width: '24rem', height: '24rem', top: 0, left: 0, transform: 'translate(-50%,-50%)', borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%', filter: 'blur(40px)', zIndex: 0, opacity: 0.4 }}
      />
      <div
        className="blob-bg bg-primary-fixed/30 absolute pointer-events-none"
        style={{ width: '31rem', height: '31rem', top: '33%', right: 0, transform: 'translateX(33%)', borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%', filter: 'blur(40px)', zIndex: 0, opacity: 0.4 }}
      />

      {/* Main Content */}
      <main className="max-w-[800px] mx-auto px-6 py-10 md:py-16 relative z-10">
        {/* Header */}
        <header className="text-center mb-16 relative">
          <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-10">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: '120px' }}>security</span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary hover:text-surface-tint mb-8 font-label-md text-label-md transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Home
          </Link>
          <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-surface mb-6">
            Our Promise to You: Privacy First.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            This is a safe space. We believe your personal thoughts, progress, and data belong entirely to you. Here is a clear, human-readable guide to how we protect your journey.
          </p>
        </header>

        {/* Bento Grid — Privacy Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-surface-container-lowest border border-surface-container rounded-xl p-8 shadow-[0_10px_30px_rgba(139,168,142,0.05)] hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[24px]">visibility_off</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-4">Who can see my notes?</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Only you. Any journal entries, mood tracking, or personal reflections are kept private. We never sell or share your reflections with third parties.
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-surface-container rounded-xl p-8 shadow-[0_10px_30px_rgba(139,168,142,0.05)] hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[24px]">cloud_done</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-4">How my data is stored</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              One-time verification codes are hashed server-side with HMAC-SHA256, expire in 10 minutes, and are never stored in plaintext.
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-surface-container rounded-xl p-8 shadow-[0_10px_30px_rgba(139,168,142,0.05)] hover:-translate-y-1 transition-transform duration-300 md:col-span-2">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="w-12 h-12 shrink-0 bg-tertiary-fixed text-on-tertiary-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]">gavel</span>
              </div>
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">My rights</h3>
                <ul className="space-y-3 font-body-md text-body-md text-on-surface-variant">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[18px]">eco</span>
                    The right to know exactly what data we hold.
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[18px]">eco</span>
                    The right to export your personal data anytime.
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-[18px]">eco</span>
                    The right to clear your account and leave without a trace.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Action Section */}
        <section className="mt-16 pt-12 border-t border-surface-container">
          <h2 className="font-headline-lg text-headline-lg text-on-surface text-center mb-8">Your Data, Your Control</h2>

          {statusMsg && (
            <div role="status" className="mb-6 text-center text-sm font-semibold text-primary bg-primary-fixed/40 py-3 px-6 rounded-full max-w-md mx-auto">
              {statusMsg}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              type="button"
              onClick={handleExportData}
              className="w-full sm:w-auto px-8 py-4 bg-primary-container text-on-primary-container rounded-full font-label-md text-label-md shadow-[0_4px_15px_rgba(139,168,142,0.15)] hover:bg-surface-tint hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">download</span>
              Export my data
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-error/20 text-error rounded-full font-label-md text-label-md hover:bg-error/5 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">delete_forever</span>
              Delete account
            </button>
          </div>
          <p className="text-center font-body-md text-body-md text-on-surface-variant mt-6 max-w-lg mx-auto">
            Take your time deciding. Clearing your account immediately removes your active session and local progress data.
          </p>
        </section>
      </main>

      {confirmDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setConfirmDelete(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-surface-container-high text-center" onClick={(e) => e.stopPropagation()}>
            <span className="material-symbols-outlined text-5xl text-error mb-3 block">warning</span>
            <h3 className="font-headline-md text-xl font-bold text-on-surface mb-2">Clear session &amp; local data?</h3>
            <p className="text-sm text-on-surface-variant mb-6">
              This will sign you out and remove your locally stored mindful minutes and quiz score.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-6 py-2.5 rounded-full border border-outline-variant text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                className="px-6 py-2.5 rounded-full bg-error text-on-error text-sm font-bold"
              >
                Confirm Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
