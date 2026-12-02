export const BLOG_CATEGORIES = [
  'All Posts',
  'Mindfulness',
  'Anxiety & Stress',
  'Sleep & Rest',
  'Therapy & Healing',
  'Community & Connection',
];

export const BLOG_POSTS = [
  {
    slug: 'finding-stillness-in-a-fast-world',
    title: 'Finding Stillness in a World That Never Stops Moving',
    date: 'November 24, 2026',
    author: 'A Place to Breathe Editorial Team',
    readingTime: '5 min read',
    category: 'Mindfulness',
    featured: true,
    image: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&auto=format&fit=crop&q=80',
    imageAlt: 'Morning light shining gently through calm forest trees',
    excerpt:
      'Our nervous systems were not built for constant alerts. Explore small, realistic ways to reclaim quiet mental space without abandoning modern life.',
    sections: [
      'Most of us do not notice how tense our shoulders are until we finally sit still for five minutes. Throughout the day, tiny pings, headlines, and unfinished tasks keep our sympathetic nervous system idling in low gear—never quite in crisis, yet never fully resting.',
      'Reclaiming stillness does not require a silent retreat. Research reviewed by the American Psychological Association shows that brief, intentional pauses—such as two minutes of slow nasal breathing or looking away from screens into natural daylight—help lower physiological arousal and restore emotional perspective.',
      'Try creating one screen-free transition ritual today: wait five minutes after waking before checking notifications, or take three unhurried breaths before closing your laptop for the evening.'
    ],
    sources: [
      {
        label: 'American Psychological Association — Mindfulness Meditation: A Research-Proven Way to Reduce Stress',
        url: 'https://www.apa.org/topics/mindfulness/meditation'
      }
    ]
  },
  {
    slug: 'why-naming-your-feelings-calms-the-amygdala',
    title: 'Name It to Tame It: How Putting Feelings Into Words Quiets Overwhelm',
    date: 'November 15, 2026',
    author: 'Dr. Elena Vance, PsyD',
    readingTime: '4 min read',
    category: 'Anxiety & Stress',
    featured: false,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&auto=format&fit=crop&q=80',
    imageAlt: 'Handwritten journal notebook beside warm natural light',
    excerpt:
      'Neuroimaging research on "affect labeling" shows that simply naming an emotion in a journal or out loud reduces amygdala reactivity.',
    sections: [
      'When anxiety feels blurry and all-encompassing, it often grows louder. Neuroscientist Matthew Lieberman and colleagues at UCLA demonstrated through fMRI studies that "affect labeling"—simply putting emotions into specific words like "I feel stretched thin and worried about tomorrow"—decreases activity in the amygdala while engaging the right ventrolateral prefrontal cortex.',
      'In other words, journaling or speaking honestly to a trusted friend is not just venting; it helps your thinking brain regulate your alarm system. Precision helps too: distinguishing "exhausted" from "lonely" or "pressured" points you toward what you actually need.',
      'Next time overwhelm hits, open the Private Journal and write two honest sentences starting with "Right now, I notice I am feeling..." without judging or editing what appears.'
    ],
    sources: [
      {
        label: 'Lieberman et al. (2007), Putting Feelings Into Words: Affect Labeling Disrupts Amygdala Activity — Psychological Science / PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/17576282/'
      }
    ]
  },
  {
    slug: 'why-morning-light-shapes-nighttime-calm',
    title: 'Why Morning Sunlight Shapes Your Nighttime Calm',
    date: 'November 8, 2026',
    author: 'Amina Nour, LPC',
    readingTime: '4 min read',
    category: 'Sleep & Rest',
    featured: false,
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&auto=format&fit=crop&q=80',
    imageAlt: 'Golden sunrise light across a tranquil meadow',
    excerpt:
      'Good sleep actually begins within an hour of waking up. Learn how natural daylight anchors cortisol curves and evening melatonin release.',
    sections: [
      'When we struggle to fall asleep, we usually look only at what happened at 10:00 PM. Yet circadian biology works on a 24-hour loop. Getting ten to fifteen minutes of outdoor natural light shortly after waking signals your circadian clock to start the day’s timer, supporting healthy daytime alertness and an earlier, smoother release of melatonin roughly fourteen to sixteen hours later.',
      'Guidance from the CDC and the National Institute of General Medical Sciences emphasizes that even on overcast mornings, outdoor daylight is orders of magnitude brighter than indoor bulbs. Stepping outside with morning tea or walking the first ten minutes of your commute can steadier both sleep onset and daytime mood.'
    ],
    sources: [
      {
        label: 'National Institute of General Medical Sciences (NIH) — Circadian Rhythms Fact Sheet',
        url: 'https://www.nigms.nih.gov/education/fact-sheets/Pages/circadian-rhythms.aspx'
      },
      {
        label: 'CDC — Tips for Better Sleep & Circadian Consistency',
        url: 'https://www.cdc.gov/sleep/about/index.html'
      }
    ]
  },
  {
    slug: 'what-to-expect-in-your-first-therapy-session',
    title: 'What to Expect in Your First Therapy Session (And How to Prepare Lightly)',
    date: 'October 30, 2026',
    author: 'David Zhao, LCSW',
    readingTime: '5 min read',
    category: 'Therapy & Healing',
    featured: false,
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=900&auto=format&fit=crop&q=80',
    imageAlt: 'Warm, welcoming conversation setting with soft natural lighting',
    excerpt:
      'Feeling nervous before a first counseling session is completely normal. Here is a gentle walkthrough of what happens and three questions you can ask.',
    sections: [
      'Many people delay booking support because they assume they need a polished speech explaining their entire life history. In truth, a first intake session is simply an unhurried get-to-know-you conversation. Your therapist will ask what brought you in now, check on sleep, stress, and safety, and invite you to share only at a pace that feels comfortable.',
      'Research compiled by the American Psychological Association shows that the therapeutic alliance—how safe, heard, and understood you feel with your clinician—is one of the strongest predictors of meaningful progress. You are always allowed to ask about a therapist’s approach, session rhythm, and goals.',
      'Before your call, jot down just three bullet points: what feels heaviest lately, what kind of support you hope for, and one question you want to ask.'
    ],
    sources: [
      {
        label: 'American Psychological Association — Understanding Psychotherapy and How It Works',
        url: 'https://www.apa.org/topics/psychotherapy/understanding'
      }
    ]
  },
  {
    slug: 'healing-together-the-science-of-peer-support',
    title: 'Healing Together: Why Safe Community Connection Protects Mental Wellbeing',
    date: 'October 21, 2026',
    author: 'Marcus Holloway, LMFT',
    readingTime: '5 min read',
    category: 'Community & Connection',
    featured: false,
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&auto=format&fit=crop&q=80',
    imageAlt: 'Friends smiling warmly together outdoors at sunset',
    excerpt:
      'Loneliness amplifies stress, while supportive peer spaces buffer emotional pain. Discover why sharing in safe communities fosters resilience.',
    sections: [
      'Stress loves isolation—it whispers that everyone else has life effortlessly figured out while you are barely keeping up. Yet public health data from the U.S. Surgeon General’s Advisory on Social Connection and the World Health Organization confirms that meaningful social connection is one of the strongest protective factors for both mental and physical health.',
      'Moderated peer spaces offer something unique alongside clinical care: the immediate relief of hearing someone say, "I have felt that exact tightness too." When shame gives way to shared humanity, people are far more likely to practice coping tools and seek help when needed.',
      'Whether it is reading Stories of Hope, leaving an encouraging note in our moderated Community space, or texting one trusted friend today, small moments of genuine connection matter deeply.'
    ],
    sources: [
      {
        label: 'U.S. Department of Health & Human Services — Surgeon General Advisory: Our Epidemic of Loneliness and Isolation',
        url: 'https://www.hhs.gov/sites/default/files/surgeon-general-social-connection-advisory.pdf'
      },
      {
        label: 'World Health Organization — Social Isolation and Loneliness',
        url: 'https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/social-isolation-and-loneliness'
      }
    ]
  },
  {
    slug: 'the-54321-sensory-reset-for-busy-days',
    title: 'The 5-4-3-2-1 Sensory Reset: A Pocket Tool for Sudden Overwhelm',
    date: 'October 12, 2026',
    author: 'A Place to Breathe Editorial Team',
    readingTime: '4 min read',
    category: 'Anxiety & Stress',
    featured: false,
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=900&auto=format&fit=crop&q=80',
    imageAlt: 'Calm stones balanced beside quiet water',
    excerpt:
      'When your thoughts race ahead into worst-case scenarios, sensory grounding pulls your nervous system gently back to the room you are actually in.',
    sections: [
      'Panic and acute stress pull attention away from the present moment and into alarming predictions about what might happen next. Grounding exercises interrupt that loop by shifting processing power toward concrete sensory input—sight, touch, sound, smell, and steady breath.',
      'To practice the 5-4-3-2-1 technique anywhere—on a train, before a presentation, or late at night—silently notice five objects around you, four physical sensations (such as your feet on the floor or fabric on your wrist), three distinct sounds, two scents, and one deliberate slow exhale.',
      'As Mayo Clinic Health System clinicians note, grounding works best when practiced occasionally while calm, so it feels familiar and accessible whenever stress rises.'
    ],
    sources: [
      {
        label: 'Mayo Clinic Health System — 5-4-3-2-1: Countdown to Make Anxiety Blast Off',
        url: 'https://www.mayoclinichealthsystem.org/hometown-health/speaking-of-health/5-4-3-2-1-countdown-to-make-anxiety-blast-off'
      }
    ]
  }
];

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}
