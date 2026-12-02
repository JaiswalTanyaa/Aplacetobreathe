import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const STORIES = [
  {
    id: 's1',
    author: 'Sarah',
    category: 'Anxiety',
    tag: 'Guided Support',
    quote:
      "I didn't realize how much weight I was carrying until someone finally offered to help me set it down. The guided sessions gave me practical tools, but mostly, they gave me hope.",
    span: 'md:col-span-8',
  },
  {
    id: 's2',
    author: 'David',
    category: 'Relationships',
    tag: 'Therapy',
    quote:
      "Therapy wasn't just about talking; it was about untangling the knots in my relationship. We learned to communicate without defensiveness.",
    span: 'md:col-span-4',
  },
  {
    id: 's3',
    author: 'Maya',
    category: 'Academic Stress',
    tag: 'Workshops',
    quote:
      'The pressure of finals was paralyzing. I used the workshops to break down my tasks and learned breathing exercises that actually worked during exams. I finally feel like I can breathe again.',
    span: 'md:col-span-8',
  },
  {
    id: 's4',
    author: 'Jordan',
    category: 'Finding Balance',
    tag: 'Daily Practice',
    quote:
      'Setting a gentle boundary around evening emails and practicing 4-7-8 breathing before bed gave me my mornings back.',
    span: 'md:col-span-4',
  },
];

const CATEGORIES = ['All Stories', 'Anxiety', 'Relationships', 'Academic Stress', 'Finding Balance'];

export default function StoriesOfHope() {
  const [activeCategory, setActiveCategory] = useState('All Stories');

  const visibleStories =
    activeCategory === 'All Stories'
      ? STORIES
      : STORIES.filter((s) => s.category === activeCategory);

  return (
    <div className="bg-background text-on-background relative overflow-x-hidden min-h-screen pb-16">
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '-10%', left: '-10%',
          width: '50vw', height: '50vw',
          backgroundColor: '#ecdcfd',
          borderRadius: '43% 57% 73% 27% / 46% 38% 62% 54%',
          opacity: 0.4, filter: 'blur(60px)', zIndex: 0,
        }}
      />
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', bottom: '20%', right: '-5%',
          width: '40vw', height: '40vw',
          backgroundColor: '#ffdcc4',
          borderRadius: '63% 37% 53% 47% / 36% 58% 42% 64%',
          opacity: 0.3, filter: 'blur(80px)', zIndex: 0,
        }}
      />

      <main className="pt-8 pb-10 max-w-container-max mx-auto px-6 relative z-10">
        {/* Header */}
        <header className="text-center mb-12 max-w-3xl mx-auto pt-8">
          <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-primary mb-6">
            Real Journeys of Healing
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Read stories from individuals who found their footing, rebuilt connections, and discovered a renewed sense of balance.
          </p>
        </header>

        {/* Filters */}
        <section className="mb-12 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`font-label-md text-label-md px-6 py-2.5 rounded-full transition-colors border ${
                activeCategory === cat
                  ? 'bg-primary-container text-on-primary-container border-primary/20 shadow-sm'
                  : 'bg-secondary-container/40 text-on-secondary-container hover:bg-secondary-container border-surface-variant'
              }`}
            >
              {cat}
            </button>
          ))}
        </section>

        {/* Bento Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min">
          {visibleStories.map((story) => (
            <article
              key={story.id}
              className={`col-span-1 ${story.span} bg-surface-container-lowest rounded-xl p-8 border border-surface-variant flex flex-col justify-between shadow-[0_10px_24px_rgba(139,168,142,0.06)] hover:-translate-y-0.5 transition-all`}
            >
              <div>
                <span className="inline-flex items-center gap-1 mb-4" style={{ color: '#dd8f50' }}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                </span>
                <blockquote className="font-body-lg text-body-lg text-on-surface mb-6 leading-relaxed">
                  "{story.quote}"
                </blockquote>
              </div>
              <div className="flex justify-between items-end mt-4">
                <div>
                  <p className="font-headline-md text-headline-md text-primary">{story.author}</p>
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mt-1">
                    {story.category}
                  </p>
                </div>
                <span className="bg-secondary-container text-on-secondary-container font-label-md text-xs px-4 py-1 rounded-full">
                  {story.tag}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/community"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90"
          >
            Share Your Story in the Community →
          </Link>
        </div>
      </main>
    </div>
  );
}
