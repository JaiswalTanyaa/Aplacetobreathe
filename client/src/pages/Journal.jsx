import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const MOODS = ['Peaceful', 'Calm', 'Grateful', 'Reflective', 'Anxious', 'Overwhelmed', 'Hopeful'];

export default function Journal() {
  const [title, setTitle] = useState('');
  const [journalText, setJournalText] = useState('');
  const [mood, setMood] = useState('Peaceful');
  const [entries, setEntries] = useState([]);
  const [loadingEntries, setLoadingEntries] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [shareWithTherapist, setShareWithTherapist] = useState(false);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  useEffect(() => {
    let active = true;
    api.getJournalEntries()
      .then((data) => {
        if (active) {
          setEntries(Array.isArray(data) ? data : []);
          setLoadingEntries(false);
        }
      })
      .catch(() => {
        if (active) setLoadingEntries(false);
      });
    return () => { active = false; };
  }, []);

  const handleSaveEntry = async (e) => {
    e.preventDefault();
    if (!journalText.trim()) {
      setErrorMessage('Write a few thoughts before saving your entry.');
      return;
    }

    setSaving(true);
    setErrorMessage('');
    setSaveMessage('');

    try {
      const entryTitle = title.trim() || `Reflection — ${today}`;
      const saved = await api.createJournalEntry({
        title: entryTitle,
        content: journalText.trim(),
        mood,
        tags: shareWithTherapist ? ['Shared with Therapist'] : ['Private'],
      });
      setEntries((prev) => [saved, ...prev]);
      setTitle('');
      setJournalText('');
      setSaveMessage('Entry saved to your sanctuary journal.');
      setTimeout(() => setSaveMessage(''), 4000);
    } catch (err) {
      setErrorMessage(err.message || 'Could not save journal entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteEntry = async (id) => {
    try {
      await api.deleteJournalEntry(id);
      setEntries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setErrorMessage(err.message || 'Could not delete journal entry.');
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden pb-16">
      {/* Floating Blob Backgrounds */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            top: '-200px', left: '-100px',
            width: '600px', height: '600px',
            background: '#b0ceb2',
            filter: 'blur(80px)', opacity: 0.4,
            animation: 'float 20s infinite ease-in-out alternate',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: '30%', right: '-150px',
            width: '500px', height: '500px',
            background: '#d0c1e0',
            filter: 'blur(80px)', opacity: 0.4,
            animation: 'float 20s infinite ease-in-out alternate',
            animationDelay: '-7s',
          }}
        />
      </div>

      <style>{`
        @keyframes float {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(50px, 30px) scale(1.1); }
        }
      `}</style>

      {/* Main Grid */}
      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 py-8 max-w-container-max mx-auto w-full">
        {/* Sidebar — Past Entries */}
        <aside className="lg:col-span-4 flex flex-col">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-outline">history</span>
            Past Entries
          </h2>

          {loadingEntries ? (
            <p className="text-sm text-on-surface-variant">Loading past entries…</p>
          ) : entries.length === 0 ? (
            <div className="bg-white/70 rounded-2xl p-6 text-center border border-outline-variant/20">
              <span className="material-symbols-outlined text-4xl text-outline-variant mb-2 block">edit_note</span>
              <p className="font-body-md text-on-surface-variant text-sm">
                Your saved journal entries will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[65vh] overflow-y-auto pr-1">
              {entries.map((entry) => (
                <div
                  key={entry._id}
                  className="bg-white/85 rounded-2xl p-4 border border-outline-variant/20 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary-fixed/60 text-on-primary-fixed">
                      {entry.mood || 'Peaceful'}
                    </span>
                    <span className="text-[11px] text-outline">{entry.date}</span>
                  </div>
                  <h3 className="font-bold text-sm text-on-surface mb-1">{entry.title}</h3>
                  <p className="text-xs text-on-surface-variant line-clamp-3 mb-2">{entry.content}</p>
                  <button
                    type="button"
                    onClick={() => handleDeleteEntry(entry._id)}
                    className="text-[11px] text-error hover:underline font-semibold"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Main Writing Canvas */}
        <section
          className="lg:col-span-8 flex flex-col p-6 md:p-10 rounded-3xl border border-outline-variant/20 transition-all duration-500 ease-out"
          style={{
            minHeight: '70vh',
            background: '#ffffff',
            boxShadow: '0 8px 32px rgba(139,168,142,0.08)',
          }}
        >
          <form onSubmit={handleSaveEntry} className="flex flex-col flex-grow">
            {/* Canvas Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-4 border-b border-outline-variant/10">
              <div className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined opacity-70" style={{ fontSize: '20px' }}>calendar_today</span>
                <span className="font-headline-md text-headline-md text-on-surface">{today}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={shareWithTherapist}
                    onChange={(e) => setShareWithTherapist(e.target.checked)}
                  />
                  <div className="relative w-11 h-6 bg-surface-dim rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border after:border-outline-variant after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                  <span className="ms-3 font-label-md text-xs text-on-surface-variant select-none flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">
                      {shareWithTherapist ? 'lock' : 'lock_open'}
                    </span>
                    Share with therapist
                  </span>
                </label>
              </div>
            </header>

            {/* Title & Mood */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <input
                type="text"
                placeholder="Optional entry title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-label="Journal entry title"
                className="md:col-span-2 bg-surface-container-low rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/30"
              />
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                aria-label="Current mood"
                className="bg-surface-container-low rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/30"
              >
                {MOODS.map((m) => (
                  <option key={m} value={m}>Mood: {m}</option>
                ))}
              </select>
            </div>

            {saveMessage && (
              <div role="status" className="mb-3 px-4 py-2 rounded-xl bg-primary-fixed/40 text-on-primary-fixed text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-primary">cloud_done</span>
                {saveMessage}
              </div>
            )}

            {errorMessage && (
              <div role="alert" className="mb-3 px-4 py-2 rounded-xl bg-error-container text-on-error-container text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Writing Area */}
            <div className="flex-grow relative min-h-[260px]">
              <textarea
                className="w-full h-full min-h-[260px] bg-transparent resize-none outline-none border-0 focus:ring-0 font-body-lg text-body-lg text-on-surface placeholder:text-outline-variant/60 leading-relaxed p-0 m-0"
                placeholder="What's on your mind today? Take your time, this is a safe space."
                value={journalText}
                onChange={(e) => { setJournalText(e.target.value); setErrorMessage(''); }}
              />
            </div>

            <div className="pt-4 border-t border-outline-variant/10 flex items-center justify-between gap-4">
              <span className="text-xs text-outline flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">lock</span>
                Private &amp; stored safely
              </span>
              <button
                type="submit"
                disabled={saving}
                className="px-8 py-3 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">save</span>
                {saving ? 'Saving…' : 'Save Entry'}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
