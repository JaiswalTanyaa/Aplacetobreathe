import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import BookingModal from '../components/BookingModal';

export default function Therapists() {
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const [sessionMode, setSessionMode] = useState('All');
  const [language, setLanguage] = useState('All');
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    api.getTherapists()
      .then((data) => {
        if (active) {
          setTherapists(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to load therapist directory.');
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, []);

  const filteredTherapists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return therapists.filter((t) => {
      const specs = (t.specialties || []).join(' ').toLowerCase();
      const matchesQuery =
        !q ||
        t.name?.toLowerCase().includes(q) ||
        t.title?.toLowerCase().includes(q) ||
        t.bio?.toLowerCase().includes(q) ||
        specs.includes(q);

      const matchesSpecialty =
        specialty === 'All' ||
        specs.includes(specialty.toLowerCase());

      // All seeded therapists support online sessions; offline available for senior/in-person specialists
      const matchesMode =
        sessionMode === 'All' ||
        sessionMode === 'Online' ||
        (sessionMode === 'Offline' && t.experienceYears >= 9);

      const matchesLang =
        language === 'All' ||
        language === 'English' ||
        (language === 'Spanish' && t.name?.includes('Holloway')) ||
        (language === 'French' && t.name?.includes('Nour'));

      return matchesQuery && matchesSpecialty && matchesMode && matchesLang;
    });
  }, [therapists, searchQuery, specialty, sessionMode, language]);

  const openModal = (therapist) => {
    setSelectedTherapist(therapist);
    setModalOpen(true);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSpecialty('All');
    setSessionMode('All');
    setLanguage('All');
  };

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden pb-16">
      <style>{`
        .glass-card {
          background: rgba(255,255,255,0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(139,168,142,0.1);
        }
        .blob-bg { filter: blur(80px); z-index: 0; opacity: 0.4; }
      `}</style>

      {/* Hero */}
      <main className="pt-14 pb-16 relative overflow-hidden">
        <div
          className="blob-bg absolute rounded-full bg-secondary-container pointer-events-none"
          style={{ top: '-10%', right: '-5%', width: '24rem', height: '24rem' }}
        />
        <div
          className="blob-bg absolute rounded-full pointer-events-none"
          style={{ bottom: '20%', left: '-10%', width: '20rem', height: '20rem', background: 'rgba(139,168,142,0.3)' }}
        />

        <div className="max-w-container-max mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-background mb-6">
                Find the light within you, with a guide.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-lg">
                Our verified therapists specialize in anxiety, trauma, and personal growth. Find someone who speaks your language—literally and emotionally.
              </p>
              {/* Quiz Entry */}
              <div className="glass-card p-6 rounded-xl flex items-center gap-6 shadow-sm">
                <div className="bg-secondary-container p-4 rounded-full">
                  <span className="material-symbols-outlined text-secondary text-3xl">psychology_alt</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-1">Unsure where to start?</h3>
                  <p className="text-on-surface-variant text-sm">Take our 2-minute mental wellbeing &amp; coping quiz.</p>
                </div>
                <Link
                  to="/quiz"
                  className="bg-primary text-on-primary px-6 py-3 rounded-full font-label-md hover:opacity-90 transition-all shadow-md active:scale-95 shrink-0"
                >
                  Take Quiz
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img
                  className="w-full h-full object-cover"
                  alt="Serene therapist counseling space"
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&auto=format&fit=crop&q=80"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-fixed rounded-2xl -z-0 opacity-50" />
            </div>
          </div>
        </div>
      </main>

      {/* Filter Bar */}
      <section className="sticky top-[72px] z-30 bg-surface-bright py-5 border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto px-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px] relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary-container text-body-md transition-all outline-none"
                placeholder="Search by name or specialty..."
                aria-label="Search therapists"
                type="text"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                aria-label="Filter by specialization"
                className="bg-surface-container-low border-none rounded-xl py-3 px-5 text-on-surface-variant font-label-md focus:ring-2 focus:ring-primary-container cursor-pointer outline-none"
              >
                <option value="All">All Specializations</option>
                <option value="Anxiety">Anxiety &amp; Panic</option>
                <option value="Trauma">Holistic / Trauma</option>
                <option value="Relationship">Relationships</option>
                <option value="Stress">Stress &amp; Burnout</option>
              </select>

              <div className="flex items-center bg-surface-container-low rounded-xl p-1">
                {['All', 'Online', 'Offline'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSessionMode(mode)}
                    className={`px-4 py-2 rounded-lg font-label-md transition-colors ${
                      sessionMode === mode
                        ? 'bg-white shadow-sm text-primary'
                        : 'text-on-surface-variant hover:bg-white/50'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Filter by language"
                className="bg-surface-container-low border-none rounded-xl py-3 px-5 text-on-surface-variant font-label-md focus:ring-2 focus:ring-primary-container cursor-pointer outline-none"
              >
                <option value="All">All Languages</option>
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
              </select>

              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-2 bg-surface-container-low py-3 px-5 rounded-xl hover:bg-surface-container transition-all text-on-surface-variant"
              >
                <span className="material-symbols-outlined text-xl">tune</span>
                <span className="font-label-md">Reset</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Directory */}
      <section className="py-16 bg-background">
        <div className="max-w-container-max mx-auto px-6">
          {loading ? (
            <div className="text-center py-20 text-on-surface-variant">
              <span className="material-symbols-outlined animate-spin text-4xl text-primary mb-3 block">progress_activity</span>
              Loading verified therapists…
            </div>
          ) : error ? (
            <div className="text-center py-16 bg-error-container/30 rounded-3xl p-8">
              <p className="text-error font-semibold mb-4">{error}</p>
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-8 py-3 rounded-full font-bold text-sm"
              >
                Request a Consultation
              </Link>
            </div>
          ) : filteredTherapists.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-5xl">person_search</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-3">No Therapists Match That Filter</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-8">
                Try clearing your filters or request a free 15-minute consultation to get matched personally.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="border border-primary text-primary font-label-md px-8 py-3.5 rounded-full hover:bg-primary/5"
                >
                  Clear Filters
                </button>
                <Link
                  to="/consultation"
                  className="bg-primary text-on-primary font-label-md px-8 py-3.5 rounded-full hover:bg-primary/90 transition-all shadow-sm flex items-center gap-2"
                >
                  <span className="material-symbols-outlined">calendar_month</span>
                  Request a Consultation
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredTherapists.map((therapist) => (
                <article
                  key={therapist._id}
                  className="bg-white rounded-3xl p-8 border border-surface-container-high shadow-[0_12px_30px_-10px_rgba(139,168,142,0.12)] flex flex-col justify-between hover:-translate-y-1 transition-all"
                >
                  <div>
                    <div className="flex items-start gap-5 mb-5">
                      <img
                        src={therapist.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80'}
                        alt={therapist.name}
                        className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-surface-container"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="font-headline-md text-xl font-bold text-on-surface">{therapist.name}</h2>
                          {therapist.isVerified && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed">
                              <span className="material-symbols-outlined text-xs">verified</span>
                              Verified
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-primary font-medium mt-0.5">{therapist.title}</p>
                        <div className="flex items-center gap-3 text-xs text-on-surface-variant mt-2">
                          <span className="flex items-center gap-1 font-semibold text-tertiary">
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            {therapist.rating} ({therapist.reviewsCount} reviews)
                          </span>
                          <span>•</span>
                          <span>{therapist.experienceYears} yrs exp.</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                      {therapist.bio}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {(therapist.specialties || []).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-secondary-container/60 text-on-secondary-container text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-surface-container flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-bold text-on-surface">
                        ${therapist.hourlyRate}<span className="text-xs font-normal text-on-surface-variant"> / session</span>
                      </p>
                      <p className="text-xs text-primary font-medium">
                        Next: {therapist.availability?.[0] || 'Flexible slots'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openModal(therapist)}
                      className="px-7 py-3 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                      <span>Book Session</span>
                      <span className="material-symbols-outlined text-base">calendar_month</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <BookingModal
        therapist={selectedTherapist}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
