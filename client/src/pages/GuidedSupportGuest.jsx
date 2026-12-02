import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function GuidedSupportGuest() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'bot', text: "Hello. I'm here to listen. How are you feeling right now? Take your time, there's no rush." },
    { sender: 'user', text: "I'm feeling a bit overwhelmed today. Things just feel like too much." },
    {
      sender: 'bot',
      text: "It's completely understandable to feel overwhelmed sometimes. Acknowledging it is a brave first step. Would you like to try a brief, guided breathing exercise together, or would you prefer to just talk about what's on your mind?",
      chips: ['Try breathing exercise', 'I just want to talk'],
    },
  ]);

  const sendMessage = (textOverride) => {
    const text = (textOverride ?? inputValue).trim();
    if (!text) return;

    const lower = text.toLowerCase();
    let reply = "Thank you for sharing that. Take one slow exhale right now—you don't have to carry everything at once.";
    if (lower.includes('breathing')) {
      reply = 'Let us try 4-7-8 breathing together: inhale quietly for 4 seconds, hold for 7 seconds, and exhale softly for 8 seconds. You can also open our interactive Breathing Pacer on the Explore page.';
    } else if (lower.includes('talk')) {
      reply = "I'm right here listening. Write as much or as little as feels helpful—there is zero pressure to have everything figured out.";
    }

    setMessages((prev) => [
      ...prev,
      { sender: 'user', text },
      { sender: 'bot', text: reply },
    ]);
    if (!textOverride) setInputValue('');
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col font-body-md bg-background text-on-background pb-10">
      <div
        style={{
          position: 'absolute', background: '#8ba88e',
          width: '400px', height: '400px',
          borderRadius: '50% 40% 60% 40%',
          top: '-100px', left: '-100px',
          filter: 'blur(80px)', opacity: 0.4, zIndex: 0, pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute', background: '#ecdcfd',
          width: '500px', height: '500px',
          borderRadius: '40% 60% 40% 50%',
          bottom: '-150px', right: '-100px',
          filter: 'blur(80px)', opacity: 0.4, zIndex: 0, pointerEvents: 'none',
        }}
      />

      <main
        className="flex-1 mt-0 relative z-10 flex flex-col max-w-3xl w-full mx-auto pt-6 pb-4 px-4 sm:px-6 lg:px-8"
        style={{ minHeight: '78vh' }}
      >
        <div className="text-center mb-6">
          <h1 className="font-headline-lg text-headline-lg text-primary mb-2">Guided Support</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Your safe space to reflect and find calm.</p>
        </div>

        {/* Chat Messages */}
        <div
          className="flex-1 overflow-y-auto flex flex-col gap-6 p-5 rounded-xl border border-surface-variant mb-4 max-h-[55vh]"
          style={{ background: 'rgba(251,249,245,0.55)', backdropFilter: 'blur(4px)', boxShadow: '0 20px 20px 0 rgba(139,168,142,0.05)' }}
        >
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-4 max-w-[85%] ${m.sender === 'user' ? 'self-end flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${m.sender === 'user' ? 'bg-secondary-container' : 'bg-primary-container'}`}>
                <span className={`material-symbols-outlined ${m.sender === 'user' ? 'text-on-secondary-container' : 'text-on-primary-container'}`}>
                  {m.sender === 'user' ? 'person' : 'spa'}
                </span>
              </div>
              <div className={m.sender === 'user' ? 'bg-surface-container rounded-2xl rounded-tr-sm p-4 text-on-surface' : 'bg-white rounded-2xl rounded-tl-sm p-4 border border-surface-container shadow-[0_4px_12px_rgba(139,168,142,0.03)] text-on-surface'}>
                <p className="font-body-md text-body-md">{m.text}</p>
                {m.chips && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {m.chips.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => sendMessage(chip)}
                        className="bg-secondary/10 hover:bg-secondary/20 text-on-surface-variant px-4 py-2 rounded-full font-label-md text-label-md transition-colors border border-secondary/20"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Sticky Bottom Input */}
        <div className="w-full relative shrink-0 mt-auto">
          {bannerVisible && (
            <div
              className="mb-3 bg-primary-container/20 backdrop-blur-md border border-primary-container/30 rounded-xl p-4 flex items-center justify-between gap-4"
              style={{ boxShadow: '0 20px 20px 0 rgba(139,168,142,0.05)' }}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">bookmark</span>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                  Sign up to save this conversation and revisit these suggestions later.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Link to="/join" className="bg-primary text-on-primary px-4 py-1.5 rounded-full font-label-md text-label-md hover:opacity-90 transition-opacity">
                  Sign Up
                </Link>
                <button
                  type="button"
                  aria-label="Dismiss banner"
                  onClick={() => setBannerVisible(false)}
                  className="text-outline hover:text-on-surface transition-colors p-1 rounded-full hover:bg-surface-variant/50 flex items-center justify-center"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>close</span>
                </button>
              </div>
            </div>
          )}

          <form
            onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
            className="relative flex items-center bg-white rounded-2xl p-2 border border-surface-variant focus-within:ring-2 focus-within:ring-primary/30 transition-all"
            style={{ boxShadow: '0 20px 20px 0 rgba(139,168,142,0.05)' }}
          >
            <Link
              to="/explore"
              title="Open breathing tools"
              className="p-3 text-outline hover:text-primary transition-colors rounded-full hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined">add_circle</span>
            </Link>
            <input
              className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface font-body-md text-body-md placeholder:text-outline-variant px-2 py-3 outline-none"
              placeholder="Take your time..."
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-3 bg-primary text-on-primary rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center ml-2"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
          <p className="text-center text-xs text-outline mt-3 font-body-md">This is a safe space. Your privacy is respected.</p>
        </div>
      </main>
    </div>
  );
}
