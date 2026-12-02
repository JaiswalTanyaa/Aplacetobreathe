import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import BreathingTool from '../components/BreathingTool';

const EXTRA_RESOURCES = [
  {
    id: 'science-slow-exhales',
    title: 'The Science of Slow Exhales',
    desc: 'Learn how prolonged exhalations stimulate the vagus nerve and steady your heart rate.',
    focus: 'Anxiety',
    type: 'Article',
    meta: '6 min read',
    icon: 'article',
    to: '/articles/the-science-of-slow-exhales',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&auto=format&fit=crop&q=80',
    alt: 'Mindful breathing at sunrise',
  },
  {
    id: 'evening-wind-down',
    title: 'Evening Wind-Down Habits',
    desc: 'Evidence-based CBT-I routines to quiet nighttime racing thoughts and improve rest.',
    focus: 'Sleep',
    type: 'Article',
    meta: '6 min read',
    icon: 'bedtime',
    to: '/articles/evening-wind-down-restorative-sleep',
    image: 'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=600&auto=format&fit=crop&q=80',
    alt: 'Quiet bedroom lamp for sleep hygiene',
  },
  {
    id: 'nature-micro-breaks',
    title: 'Nature & Attention Restoration',
    desc: 'How 20-minute outdoor pauses lower cortisol and replenish depleted focus.',
    focus: 'Stress',
    type: 'Activity',
    meta: '20 min pause',
    icon: 'forest',
    to: '/articles/restoring-attention-nature-stillness',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop&q=80',
    alt: 'Sunlight filtering through green forest canopy',
  },
];

const CORE_CARDS = [
  {
    id: 'forest-bathing',
    title: 'Walking Meditation: The Forest Bathing Guide',
    desc: 'Learn to reconnect with your senses while moving through the world. A gentle guide to grounding yourself in nature.',
    focus: 'Stress',
    type: 'Activity',
    badge: 'Featured Activity',
    meta: '10 min',
    to: '/articles/restoring-attention-nature-stillness',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=80',
    alt: 'A serene forest landscape with warm morning light',
    span: 'md:col-span-8',
    layout: 'featured',
  },
  {
    id: 'lavender-protocol',
    title: 'The Lavender Protocol',
    desc: 'A simple 5-step ritual to prepare your mind for deep, restorative sleep.',
    focus: 'Sleep',
    type: 'Article',
    meta: '6 min read',
    icon: 'article',
    to: '/articles/evening-wind-down-restorative-sleep',
    image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=600&auto=format&fit=crop&q=80',
    alt: 'Lavender field in calm twilight',
    span: 'md:col-span-4',
    layout: 'vertical',
  },
  {
    id: 'daily-prompt',
    title: 'What made you feel safe today?',
    desc: 'Write for 5 minutes without judging your thoughts. This is just for you.',
    focus: 'Self-esteem',
    type: 'Activity',
    to: '/journal',
    span: 'md:col-span-4',
    layout: 'prompt',
  },
  {
    id: 'breathwork-panic',
    title: 'Breathwork for Acute Panic',
    desc: 'A guided 3-minute session to reset your nervous system during high-stress moments.',
    focus: 'Anxiety',
    type: 'Video',
    meta: 'Interactive Pacer',
    scrollToBreathing: true,
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=800&auto=format&fit=crop&q=80',
    alt: 'Soft peaceful sanctuary space for rhythmic breathing',
    span: 'md:col-span-8',
    layout: 'video',
  },
  {
    id: 'reclaiming-narrative',
    title: 'Reclaiming Your Narrative',
    desc: 'Simple cognitive reframing exercises to silence your inner critic.',
    focus: 'Self-esteem',
    type: 'Activity',
    meta: '7 min guide',
    icon: 'self_improvement',
    to: '/articles/self-compassion-emotional-resilience',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80',
    alt: 'Wooden desk with journal and warm tea',
    span: 'md:col-span-4',
    layout: 'vertical',
  },
  {
    id: 'quiz-card',
    title: 'Test Your Calm Toolkit',
    desc: 'Take our 10-question Mental Wellbeing Quiz with instant research-backed explanations.',
    focus: 'All',
    type: 'Activity',
    to: '/quiz',
    span: 'md:col-span-4',
    layout: 'quiz',
  },
  {
    id: '54321-method',
    title: "The '5-4-3-2-1' Method",
    desc: 'A sensory grounding technique to pull you back from an anxious spiral.',
    focus: 'Anxiety',
    type: 'Video',
    meta: '4 min guide',
    icon: 'play_circle',
    to: '/blog/the-54321-sensory-reset-for-busy-days',
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=600&auto=format&fit=crop&q=80',
    alt: 'Balanced calm stones beside quiet water',
    span: 'md:col-span-4',
    layout: 'vertical',
  },
];

export default function Explore() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeType, setActiveType] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMore, setShowMore] = useState(false);

  const focusAreas = ['All', 'Anxiety', 'Stress', 'Sleep', 'Self-esteem'];
  const contentTypes = [
    { label: 'Article', icon: 'article' },
    { label: 'Activity', icon: 'self_improvement' },
    { label: 'Video', icon: 'play_circle' },
  ];

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CORE_CARDS.filter((card) => {
      const matchesFocus = activeFilter === 'All' || card.focus === 'All' || card.focus === activeFilter;
      const matchesType = !activeType || card.type === activeType;
      const matchesQuery =
        !q ||
        card.title.toLowerCase().includes(q) ||
        card.desc.toLowerCase().includes(q) ||
        card.focus.toLowerCase().includes(q);
      return matchesFocus && matchesType && matchesQuery;
    });
  }, [activeFilter, activeType, searchQuery]);

  const scrollToBreathing = () => {
    const el = document.getElementById('interactive-breathing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative py-8 pb-20 px-6 max-w-container-max mx-auto overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Background Decorative Blobs */}
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '-80px', left: '-80px',
          width: '384px', height: '384px', background: '#8ba88e',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          filter: 'blur(60px)', opacity: 0.4, zIndex: 0,
        }}
      />
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '50%', right: '-80px',
          width: '320px', height: '320px', background: '#ecdcfd',
          borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
          filter: 'blur(60px)', opacity: 0.4, zIndex: 0,
        }}
      />

      {/* Header Section */}
      <header className="mb-12 text-center max-w-2xl mx-auto relative z-10 pt-4">
        <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-4 text-on-surface">
          Find what you need to feel whole
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Take a deep breath. Whether you're looking for a quick activity or a deep dive into mindfulness, we're here with you.
        </p>
      </header>

      {/* Search & Filter Bar */}
      <section className="mb-12 space-y-6 relative z-10">
        <div className="relative max-w-xl mx-auto group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for themes, feelings, or activities..."
            aria-label="Search activities"
            className="w-full pl-12 pr-10 py-4 bg-white border-none rounded-2xl font-body-md text-on-surface placeholder:text-outline-variant transition-all focus:outline-none focus:ring-2 focus:ring-primary/20"
            style={{ boxShadow: '0 10px 30px -5px rgba(139,168,142,0.1)' }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {/* Focus Areas */}
          <div className="flex flex-col gap-2 items-center">
            <span className="font-label-md text-label-md text-outline uppercase tracking-wider">Focus Areas</span>
            <div className="flex flex-wrap justify-center gap-2">
              {focusAreas.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setActiveFilter(area)}
                  className={`px-5 py-2 rounded-full font-label-md transition-all ${
                    activeFilter === area
                      ? 'bg-primary-container text-on-primary-container hover:opacity-90'
                      : 'bg-secondary-container/30 text-secondary hover:bg-secondary-container/50'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div className="h-10 w-px bg-outline-variant/30 self-end hidden md:block" />

          {/* Content Type */}
          <div className="flex flex-col gap-2 items-center">
            <span className="font-label-md text-label-md text-outline uppercase tracking-wider">Content Type</span>
            <div className="flex flex-wrap justify-center gap-2">
              {contentTypes.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => setActiveType(activeType === t.label ? null : t.label)}
                  className={`px-5 py-2 rounded-full font-label-md transition-all flex items-center gap-2 ${
                    activeType === t.label
                      ? 'border-2 border-primary text-primary bg-primary/5'
                      : 'border border-outline-variant text-on-surface-variant hover:border-primary'
                  }`}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      {filteredCards.length === 0 ? (
        <div className="relative z-10 text-center py-16 bg-white rounded-3xl border border-surface-container-high mb-12">
          <span className="material-symbols-outlined text-5xl text-outline-variant mb-3 block">search_off</span>
          <h3 className="font-headline-md text-xl text-on-surface mb-2">No activities matched those filters</h3>
          <p className="text-sm text-on-surface-variant mb-6">Reset your filters to browse all calming guides and exercises.</p>
          <button
            type="button"
            onClick={() => { setActiveFilter('All'); setActiveType(null); setSearchQuery(''); }}
            className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold hover:opacity-90"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
          {filteredCards.map((card) => {
            if (card.layout === 'featured') {
              return (
                <article key={card.id} className={`${card.span} group`}>
                  <div
                    className="relative overflow-hidden rounded-3xl bg-white min-h-[380px] flex flex-col md:flex-row border border-surface-container-high transition-transform duration-500 hover:-translate-y-1"
                    style={{ boxShadow: '0 10px 30px -5px rgba(139,168,142,0.1)' }}
                  >
                    <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                      <img
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        alt={card.alt}
                        src={card.image}
                      />
                    </div>
                    <div className="md:w-1/2 p-8 flex flex-col justify-center">
                      <div className="flex gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md" style={{ fontSize: '12px' }}>
                          {card.badge}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-md" style={{ fontSize: '12px' }}>
                          {card.meta}
                        </span>
                      </div>
                      <h2 className="font-headline-lg text-2xl md:text-headline-lg mb-4 text-on-surface leading-tight">
                        {card.title}
                      </h2>
                      <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                        {card.desc}
                      </p>
                      <Link
                        to={card.to}
                        className="w-fit px-8 py-3 bg-primary text-on-primary rounded-full font-headline-md hover:opacity-90 transition-all flex items-center gap-2"
                        style={{ fontSize: '16px' }}
                      >
                        Begin Journey <span className="material-symbols-outlined">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            }

            if (card.layout === 'prompt') {
              return (
                <article key={card.id} className={`${card.span} group`}>
                  <Link
                    to={card.to}
                    className="bg-secondary-container/20 rounded-3xl border border-secondary-container/30 p-8 h-full flex flex-col transition-transform duration-500 hover:-translate-y-1"
                    style={{ boxShadow: '0 10px 30px -5px rgba(139,168,142,0.1)' }}
                  >
                    <div className="flex justify-between items-start mb-12">
                      <div className="p-3 bg-white rounded-2xl">
                        <span className="material-symbols-outlined text-secondary scale-125" style={{ fontVariationSettings: "'FILL' 1", fontSize: '24px' }}>
                          favorite
                        </span>
                      </div>
                      <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">Daily Prompt</span>
                    </div>
                    <h3 className="font-headline-lg text-headline-lg text-on-secondary-container mb-4">{card.title}</h3>
                    <p className="font-body-md text-body-md text-on-secondary-container/80 mb-8 italic">{card.desc}</p>
                    <span className="mt-auto text-secondary font-headline-md flex items-center gap-2 group-hover:gap-4 transition-all">
                      Open Journal <span className="material-symbols-outlined">edit_note</span>
                    </span>
                  </Link>
                </article>
              );
            }

            if (card.layout === 'video') {
              return (
                <article key={card.id} className={`${card.span} group`}>
                  <div
                    onClick={scrollToBreathing}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && scrollToBreathing()}
                    className="bg-white rounded-3xl border border-surface-container-high overflow-hidden flex flex-col md:flex-row h-full transition-transform duration-500 hover:-translate-y-1 cursor-pointer"
                    style={{ boxShadow: '0 10px 30px -5px rgba(139,168,142,0.1)' }}
                  >
                    <div className="md:w-2/5 p-8 flex flex-col">
                      <div className="flex gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-md" style={{ fontSize: '12px' }}>
                          Guided Pacer
                        </span>
                      </div>
                      <h3 className="font-headline-lg text-headline-lg text-on-surface mb-3">{card.title}</h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mb-6">{card.desc}</p>
                      <div className="flex items-center gap-3 mt-auto">
                        <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                          <span className="material-symbols-outlined text-primary">play_arrow</span>
                        </div>
                        <span className="font-label-md text-on-surface">Start Interactive Breath</span>
                      </div>
                    </div>
                    <div className="md:w-3/5 relative overflow-hidden min-h-[220px]">
                      <img className="w-full h-full object-cover" alt={card.alt} src={card.image} />
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/0 transition-colors" />
                    </div>
                  </div>
                </article>
              );
            }

            if (card.layout === 'quiz') {
              return (
                <article key={card.id} className={`${card.span} group`}>
                  <div className="bg-surface-container-low rounded-3xl p-8 h-full flex flex-col justify-center text-center border border-dashed border-outline-variant transition-all hover:bg-white hover:border-solid">
                    <span className="material-symbols-outlined text-primary mb-4" style={{ fontSize: '40px' }}>explore</span>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{card.title}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-6">{card.desc}</p>
                    <Link
                      to="/quiz"
                      className="mx-auto px-6 py-2.5 border-2 border-primary text-primary rounded-full font-headline-md hover:bg-primary hover:text-white transition-all"
                      style={{ fontSize: '14px' }}
                    >
                      Take the Quiz
                    </Link>
                  </div>
                </article>
              );
            }

            return (
              <article key={card.id} className={`${card.span} group`}>
                <Link
                  to={card.to}
                  className="bg-white rounded-3xl border border-surface-container-high p-6 h-full flex flex-col transition-transform duration-500 hover:-translate-y-1"
                  style={{ boxShadow: '0 10px 30px -5px rgba(139,168,142,0.1)' }}
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                    <img
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      alt={card.alt}
                      src={card.image}
                    />
                  </div>
                  <span className="font-label-md text-label-md text-primary mb-2">{card.focus}</span>
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-2 group-hover:text-primary transition-colors">{card.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">{card.desc}</p>
                  <div className="mt-auto flex items-center text-outline font-label-md gap-2">
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{card.icon}</span>
                    {card.meta}
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}

      {/* Extra Breathing Room Resources */}
      {showMore && (
        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {EXTRA_RESOURCES.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group bg-white rounded-3xl border border-surface-container-high p-6 flex flex-col hover:-translate-y-1 transition-all shadow-sm"
            >
              <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-4">
                <img src={item.image} alt={item.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-xs font-bold text-primary mb-1">{item.focus}</span>
              <h3 className="font-headline-md text-lg font-bold text-on-surface mb-2 group-hover:text-primary">{item.title}</h3>
              <p className="text-sm text-on-surface-variant mb-4 flex-grow">{item.desc}</p>
              <span className="text-xs font-semibold text-outline flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">{item.icon}</span>
                {item.meta}
              </span>
            </Link>
          ))}
        </section>
      )}

      {/* Load More / Browse Articles */}
      <div className="mt-12 text-center relative z-10 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          className="px-10 py-4 bg-white border border-surface-container-high rounded-full font-headline-md text-primary hover:bg-primary-container/10 transition-all"
          style={{ boxShadow: '0 10px 30px -5px rgba(139,168,142,0.1)' }}
        >
          {showMore ? 'Show fewer resources' : 'Load more breathing room'}
        </button>
        <Link
          to="/articles"
          className="px-10 py-4 bg-primary text-on-primary rounded-full font-headline-md hover:opacity-90 transition-all"
        >
          Browse All Articles
        </Link>
      </div>

      {/* Interactive Breathing Tool */}
      <section id="interactive-breathing" className="mt-20 relative z-10">
        <BreathingTool />
      </section>
    </div>
  );
}
