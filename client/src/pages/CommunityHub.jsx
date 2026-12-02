import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CommunityHub() {
  const [modalOpen, setModalOpen] = useState(false);
  const [circleChoice, setCircleChoice] = useState('The Calm Circle');
  const [contactInput, setContactInput] = useState('');
  const [requested, setRequested] = useState(false);

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setRequested(true);
  };

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden pb-16">
      <style>{`
        .organic-blob {
          border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          filter: blur(40px);
          z-index: 0;
          opacity: 0.15;
          position: absolute;
        }
        .soft-card {
          background: rgba(255,255,255,0.75);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(139,168,142,0.12);
        }
      `}</style>

      <main className="pt-4 relative min-h-screen">
        {/* Background Blobs */}
        <div className="organic-blob bg-primary-container pointer-events-none" style={{ width: '24rem', height: '24rem', top: '5rem', left: '-5rem' }} />
        <div className="organic-blob bg-secondary-container pointer-events-none" style={{ width: '30rem', height: '30rem', top: '40%', right: '-5rem' }} />

        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1 space-y-6">
            <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-primary">
              Your Safe Space for Connection
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-xl">
              Healing is rarely a solitary journey. Join our moderated peer circles to find others who truly understand what you're going through, in a space built on privacy and kindness.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => { setRequested(false); setModalOpen(true); }}
                className="text-white px-8 py-4 rounded-full font-headline-md shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                style={{ background: '#F4A261' }}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
                Join Community Circle
              </button>
              <Link
                to="/community"
                className="px-8 py-4 rounded-full border border-primary text-primary font-headline-md hover:bg-primary/5 transition-all"
              >
                Visit Stories Forum
              </Link>
            </div>
            <p className="mt-2 text-sm text-outline flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              End-to-end encrypted and peer-moderated
            </p>
          </div>
          <div className="flex-1 relative">
            <img
              className="w-full h-auto rounded-[2rem] shadow-sm object-cover aspect-[4/3]"
              alt="Diverse people sitting in a supportive circle"
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&auto=format&fit=crop&q=80"
            />
          </div>
        </section>

        {/* Community Groups Bento */}
        <section className="max-w-container-max mx-auto px-6 py-16 relative z-10">
          <div className="mb-12 text-center">
            <h2 className="font-headline-lg text-headline-lg text-primary">Find Your Focus Group</h2>
            <p className="text-body-md text-on-surface-variant">We host several specialized circles to ensure you're connecting with those on a similar path.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'spa', bg: 'bg-primary-container/20 text-primary', title: 'The Calm Circle', desc: 'A gentle space focused on daily mindfulness, anxiety management, and sharing peaceful moments.', members: '152 Members Active' },
              { icon: 'night_shelter', bg: 'bg-secondary-container/30 text-secondary', title: 'The Resilience Room', desc: 'Deep support for those navigating grief, trauma recovery, or major life transitions with focused peer listeners.', members: '89 Members Active' },
              { icon: 'wb_sunny', bg: 'bg-tertiary-container/20 text-tertiary', title: 'Workshop Alumni', desc: 'For those who have completed our core workshops and want to maintain long-term progress together.', members: '314 Members Active' },
            ].map((g) => (
              <div key={g.title} className="soft-card p-8 rounded-[2rem] flex flex-col gap-4 hover:-translate-y-1 transition-transform">
                <div className={`w-12 h-12 ${g.bg} rounded-full flex items-center justify-center`}>
                  <span className="material-symbols-outlined">{g.icon}</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">{g.title}</h3>
                <p className="text-body-md text-on-surface-variant flex-grow">{g.desc}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-label-md font-label-md text-outline">{g.members}</span>
                  <button
                    type="button"
                    onClick={() => { setCircleChoice(g.title); setRequested(false); setModalOpen(true); }}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Join →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy & Safety */}
        <section className="bg-surface-container-low py-20 relative z-10">
          <div className="max-w-container-max mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <img
                className="w-full rounded-[2rem] shadow-md aspect-[4/3] object-cover"
                alt="Calm sanctuary journal representing privacy"
                src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=900&auto=format&fit=crop&q=80"
              />
            </div>
            <div className="md:w-1/2 space-y-6">
              <h2 className="font-headline-lg text-headline-lg text-primary">Privacy is Our Priority</h2>
              <p className="text-body-lg text-on-surface-variant">
                We understand the vulnerability of sharing. Our community structure keeps your phone number and personal details hidden from other members.
              </p>
              <ul className="space-y-4">
                {[
                  'Vetted entry for all new members to prevent spam.',
                  'Strict no-screenshot policy to protect shared stories.',
                  '24/7 volunteer moderators who ensure the space remains kind.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                    <span className="text-body-md">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Community Guidelines */}
        <section className="max-w-container-max mx-auto px-6 py-16 relative z-10">
          <div className="soft-card p-12 rounded-[3rem] shadow-sm relative overflow-hidden">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-8">Our Community Heartbeat</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                { n: '1', title: 'Listen First', desc: 'Create space for others to be heard. We practice active, non-judgmental listening above all else.' },
                { n: '2', title: 'Speak Your Truth', desc: 'Use "I" statements. Share your own experiences rather than giving unsolicited advice.' },
                { n: '3', title: 'Protect the Circle', desc: 'Everything shared in the community stays in the community. Maintain absolute confidentiality.' },
                { n: '4', title: 'Kindness is Mandatory', desc: 'We are all at different stages of healing. Meet every message with empathy and patience.' },
              ].map((item) => (
                <div key={item.n} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">{item.n}</span>
                    <h4 className="font-headline-md text-headline-md text-primary">{item.title}</h4>
                  </div>
                  <p className="text-body-md text-on-surface-variant ml-12">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-container-max mx-auto px-6 py-12 text-center relative z-10">
          <div className="max-w-2xl mx-auto space-y-8">
            <h2 className="font-headline-xl text-headline-xl text-primary">Ready to breathe together?</h2>
            <p className="text-body-lg text-on-surface-variant">Your tribe is waiting. Tap the button below to request an invitation to our main community hub.</p>
            <button
              type="button"
              onClick={() => { setRequested(false); setModalOpen(true); }}
              className="text-white px-12 py-5 rounded-full font-headline-md shadow-xl hover:scale-105 active:scale-95 transition-all"
              style={{ background: '#F4A261' }}
            >
              Request Community Access
            </button>
          </div>
        </section>
      </main>

      {/* Request Access Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-surface-container-high" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-md text-xl font-bold text-on-surface">Request Circle Invite</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-surface-container">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            {requested ? (
              <div className="py-6 text-center space-y-4">
                <span className="material-symbols-outlined text-5xl text-primary">check_circle</span>
                <p className="font-bold text-on-surface">Invitation Request Received</p>
                <p className="text-sm text-on-surface-variant">
                  Our moderators will send your private invite for <strong>{circleChoice}</strong> to <strong>{contactInput}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-8 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1" htmlFor="circle-select">
                    Focus Group
                  </label>
                  <select
                    id="circle-select"
                    value={circleChoice}
                    onChange={(e) => setCircleChoice(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none"
                  >
                    <option>The Calm Circle</option>
                    <option>The Resilience Room</option>
                    <option>Workshop Alumni</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1" htmlFor="invite-email">
                    Email Address
                  </label>
                  <input
                    id="invite-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#fbf9f5] border border-outline-variant/50 text-sm outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-outline-variant text-sm">
                    Cancel
                  </button>
                  <button type="submit" className="px-7 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold">
                    Request Access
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
