import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import quizQuestions from '../data/quizQuestions.json';

function getResultTier(score, total) {
  const ratio = score / total;
  if (ratio >= 0.8) {
    return {
      title: 'Calm & Well-Grounded Guide',
      badge: 'Mastery',
      message:
        'You have a strong grasp of nervous system science, sleep hygiene, and evidence-based coping tools. Keep turning that knowledge into gentle daily habits.',
    };
  }
  if (ratio >= 0.5) {
    return {
      title: 'Thoughtful Sanctuary Explorer',
      badge: 'Growing Steadily',
      message:
        'You already know key foundations for stress and sleep regulation—and exploring a couple of our deep-dive articles will sharpen the rest.',
    };
  }
  return {
    title: 'Curious Beginner on the Path',
    badge: 'Fresh Start',
    message:
      'Every small insight about how your mind and body respond to stress makes calming down easier. Explore our Articles and Breathing Tool to build your toolkit.',
  };
}

export default function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [shareStatus, setShareStatus] = useState('');

  const totalQuestions = quizQuestions.length;
  const currentQuestion = quizQuestions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQuestion.correctIndex;

  const score = answers.reduce(
    (acc, ans, idx) => (ans === quizQuestions[idx].correctIndex ? acc + 1 : acc),
    0
  );

  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100);

  const handleSelectOption = (optionIndex) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (!hasAnswered) return;
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const finalScore = answers.reduce(
        (acc, ans, idx) => (ans === quizQuestions[idx].correctIndex ? acc + 1 : acc),
        0
      );
      try {
        localStorage.setItem(
          'breathe_quiz_score',
          JSON.stringify({ score: finalScore, total: totalQuestions, completedAt: new Date().toISOString() })
        );
      } catch {
        // Ignore storage quota errors
      }
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
    setShareStatus('');
  };

  const handleShareResult = async () => {
    const tier = getResultTier(score, totalQuestions);
    const shareText = `I scored ${score}/${totalQuestions} (${tier.title}) on the A Place to Breathe Mental Wellbeing Quiz!`;
    const shareUrl = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'A Place to Breathe — Wellness Quiz Result',
          text: shareText,
          url: shareUrl,
        });
        setShareStatus('Result shared!');
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        setShareStatus('Result copied to clipboard!');
        return;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }

    setShareStatus(`${shareText}`);
  };

  const tier = getResultTier(score, totalQuestions);

  return (
    <div className="relative min-h-screen bg-background text-on-background pb-20 overflow-x-hidden">
      {/* Ambient Blobs */}
      <div
        className="pointer-events-none absolute -top-20 -left-24 w-[420px] h-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(139,168,142,0.18) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />
      <div
        className="pointer-events-none absolute bottom-10 -right-24 w-[420px] h-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(236,220,253,0.35) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />

      <main className="max-w-3xl mx-auto px-6 pt-10 relative z-10">
        {/* Header */}
        <header className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-container/25 text-primary font-label-md text-xs uppercase tracking-widest mb-4">
            <span className="material-symbols-outlined text-sm">psychology_alt</span>
            Interactive Check-In
          </span>
          <h1 className="font-headline-xl text-3xl md:text-5xl font-bold text-on-surface mb-3">
            Mental Wellbeing &amp; Calm Quiz
          </h1>
          <p className="font-body-md text-on-surface-variant max-w-xl mx-auto">
            10 evidence-based questions on breathwork, grounding, sleep, and emotional resilience—with instant feedback after every choice.
          </p>
        </header>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant mb-2">
            <span>
              {finished
                ? `Completed ${totalQuestions} of ${totalQuestions}`
                : `Question ${currentIndex + 1} of ${totalQuestions}`}
            </span>
            <span className="text-primary">{progressPercent}%</span>
          </div>
          <div
            className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Quiz Card or Score Screen */}
        {!finished ? (
          <section className="bg-white rounded-[2rem] p-7 md:p-10 border border-surface-container-high shadow-[0_20px_40px_-15px_rgba(139,168,142,0.14)]">
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold">
                {currentQuestion.category}
              </span>
              <span className="text-xs font-semibold text-outline">
                Score so far: {score}
              </span>
            </div>

            <h2 className="font-headline-lg text-xl md:text-2xl font-bold text-on-surface mb-6 leading-snug">
              {currentQuestion.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOption = idx === currentQuestion.correctIndex;

                let btnClass =
                  'border-outline-variant/50 bg-[#fbf9f5] hover:border-primary hover:bg-primary-container/10 text-on-surface';
                let badge = String.fromCharCode(65 + idx);

                if (hasAnswered) {
                  if (isRightOption) {
                    btnClass = 'border-primary bg-primary-fixed/40 text-on-primary-fixed font-semibold';
                  } else if (isSelected && !isRightOption) {
                    btnClass = 'border-error bg-error-container/60 text-on-error-container';
                  } else {
                    btnClass = 'border-surface-container bg-surface-container-low/60 text-on-surface-variant opacity-70';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all flex items-center gap-4 ${btnClass}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        hasAnswered && isRightOption
                          ? 'bg-primary text-on-primary'
                          : hasAnswered && isSelected && !isRightOption
                          ? 'bg-error text-on-error'
                          : 'bg-white border border-outline-variant text-on-surface-variant'
                      }`}
                    >
                      {badge}
                    </span>
                    <span className="flex-grow text-sm md:text-base">{opt}</span>
                    {hasAnswered && isRightOption && (
                      <span className="material-symbols-outlined text-primary shrink-0">check_circle</span>
                    )}
                    {hasAnswered && isSelected && !isRightOption && (
                      <span className="material-symbols-outlined text-error shrink-0">cancel</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback & Explanation */}
            {hasAnswered && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 p-5 rounded-2xl border ${
                  isCorrect
                    ? 'bg-primary-fixed/30 border-primary/30 text-on-primary-fixed'
                    : 'bg-tertiary-fixed/30 border-tertiary/30 text-on-surface'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                  <span className="material-symbols-outlined text-lg">
                    {isCorrect ? 'verified' : 'lightbulb'}
                  </span>
                  <span>
                    {isCorrect ? 'Correct! Nice insight.' : 'Not quite — here is what research shows:'}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Next Button */}
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                disabled={!hasAnswered}
                onClick={handleNext}
                className="px-8 py-3.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <span>{currentIndex + 1 < totalQuestions ? 'Next Question' : 'See My Score'}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-[2rem] p-8 md:p-12 border border-surface-container-high shadow-[0_20px_40px_-15px_rgba(139,168,142,0.14)] text-center">
            <div className="w-20 h-20 rounded-full bg-primary-container/30 text-primary mx-auto flex items-center justify-center mb-5">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                emoji_events
              </span>
            </div>

            <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider mb-3">
              {tier.badge}
            </span>

            <h2 className="font-headline-xl text-4xl md:text-5xl font-bold text-primary mb-2">
              {score} / {totalQuestions}
            </h2>
            <h3 className="font-headline-md text-xl font-bold text-on-surface mb-3">
              {tier.title}
            </h3>
            <p className="text-on-surface-variant max-w-lg mx-auto mb-8 leading-relaxed">
              {tier.message}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <button
                type="button"
                onClick={handleRetry}
                className="px-8 py-3.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">refresh</span>
                Retry Quiz
              </button>
              <button
                type="button"
                onClick={handleShareResult}
                className="px-8 py-3.5 rounded-full border-2 border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">share</span>
                Share Result
              </button>
            </div>

            {shareStatus && (
              <p role="status" className="text-xs font-semibold text-primary bg-primary-fixed/40 inline-block px-4 py-2 rounded-full mb-8">
                {shareStatus}
              </p>
            )}

            {/* Question Review */}
            <div className="text-left mt-6 pt-8 border-t border-surface-container-high space-y-3">
              <h4 className="font-headline-md text-base font-bold text-on-surface mb-3">
                Question Summary
              </h4>
              {quizQuestions.map((q, idx) => {
                const userAns = answers[idx];
                const right = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-2xl bg-surface-container-low border border-surface-container-high flex items-start gap-3"
                  >
                    <span className={`material-symbols-outlined text-lg mt-0.5 ${right ? 'text-primary' : 'text-error'}`}>
                      {right ? 'check_circle' : 'cancel'}
                    </span>
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-on-surface">{idx + 1}. {q.question}</p>
                      <p className="text-on-surface-variant">
                        Correct answer: <span className="font-semibold text-primary">{q.options[q.correctIndex]}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-bold">
              <Link to="/articles" className="text-primary hover:underline">
                Explore Evidence-Based Articles →
              </Link>
              <Link to="/explore" className="text-secondary hover:underline">
                Try Guided Breathing →
              </Link>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
