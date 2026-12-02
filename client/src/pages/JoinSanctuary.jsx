import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  reload,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const RESEND_COOLDOWN_SECONDS = 30;

function mapFirebaseAuthError(err) {
  const code = err?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/configuration-not-found':
      return 'Firebase Authentication is not enabled yet for this project. Open Firebase Console → Authentication → Get started, then enable Email/Password.';
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not enabled in Firebase Console (Authentication → Sign-in method).';
    case 'auth/unauthorized-domain':
      return `This domain (${window.location.hostname}) is not authorized in Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/too-many-requests':
      return 'Too many requests in a short time. Please wait a minute before trying again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Switch to Login to sign in or reset your password.';
    case 'auth/weak-password':
      return 'Please choose a password with at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please check your details and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support.';
    default:
      return err?.message || 'Unable to complete authentication. Please try again.';
  }
}

export default function JoinSanctuary() {
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'join'
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState('form'); // 'form' | 'pending' | 'reset' | 'done'
  const [pendingUser, setPendingUser] = useState(null);
  const [formError, setFormError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const navigate = useNavigate();
  const { login } = useAuth();

  /* ── 30-second resend cooldown timer ────────────────────────────────────── */
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  /* ── Resolve display name ───────────────────────────────────────────────── */
  const getResolvedName = (emailVal = contact, nameVal = name) => {
    const cleaned = String(nameVal || '').trim();
    if (cleaned) return cleaned;
    const email = String(emailVal || '').trim();
    if (email.includes('@')) {
      const prefix = email.split('@')[0];
      return prefix ? prefix.charAt(0).toUpperCase() + prefix.slice(1) : 'Friend';
    }
    return 'Friend';
  };

  /* ── Complete sign-in once Firebase emailVerified === true ──────────────── */
  const finishVerifiedLogin = async (firebaseUser, fallbackName) => {
    const resolvedName = firebaseUser.displayName || getResolvedName(firebaseUser.email, fallbackName);
    if (fallbackName && !firebaseUser.displayName) {
      try {
        await updateProfile(firebaseUser, { displayName: resolvedName });
      } catch {
        // Non-fatal profile update error
      }
    }
    api.syncSession({
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      name: resolvedName,
      emailVerified: firebaseUser.emailVerified,
    }).catch(() => {});

    login({
      uid: firebaseUser.uid,
      name: resolvedName,
      email: firebaseUser.email,
      emailVerified: firebaseUser.emailVerified,
    });
    setFormError('');
    setStatusMessage('Email verified! Taking you to your private sanctuary…');
    setStep('done');
    setTimeout(() => navigate('/explore'), 1500);
  };

  /* ── Step 1: Login or Sign Up ───────────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = contact.trim();

    if (!isFirebaseConfigured || !auth) {
      setFormError('Firebase Authentication is not configured. Check VITE_FIREBASE_* variables in client/.env.');
      return;
    }
    if (!email) {
      setFormError('Please enter your email address.');
      return;
    }
    if (password.length < 6) {
      setFormError('Password must be at least 6 characters.');
      return;
    }

    setFormError('');
    setStatusMessage('');
    setSending(true);

    try {
      if (activeTab === 'join') {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        const resolvedName = getResolvedName(email, name);
        await updateProfile(cred.user, { displayName: resolvedName });
        await sendEmailVerification(cred.user, { url: `${window.location.origin}/login` });
        setPendingUser(cred.user);
        setCooldown(RESEND_COOLDOWN_SECONDS);
        setStep('pending');
        setStatusMessage(
          `Account created! A verification email was sent to ${email}. Click the link in your inbox (check spam if needed), then tap "I've verified my email".`
        );
      } else {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        await reload(cred.user);
        if (!cred.user.emailVerified) {
          setPendingUser(cred.user);
          setStep('pending');
          setFormError(
            'Your email address is not verified yet. Unverified accounts cannot log in — please click the verification link in your inbox or resend the email below.'
          );
        } else {
          await finishVerifiedLogin(cred.user, name);
        }
      }
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSending(false);
    }
  };

  /* ── Check verification status after clicking inbox link ────────────────── */
  const handleCheckVerified = async () => {
    const targetUser = pendingUser || auth?.currentUser;
    if (!targetUser) {
      setFormError('Session expired. Please sign in again.');
      setStep('form');
      return;
    }
    setVerifying(true);
    setFormError('');
    setStatusMessage('');
    try {
      await reload(targetUser);
      if (targetUser.emailVerified) {
        await finishVerifiedLogin(targetUser, name);
      } else {
        setFormError('Your email is still unverified. Click the verification link in your inbox, then try again.');
      }
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setVerifying(false);
    }
  };

  /* ── Resend verification email with 30s cooldown ────────────────────────── */
  const handleResend = async () => {
    if (cooldown > 0 || sending || !auth) return;
    const target = pendingUser || auth.currentUser;
    if (!target) {
      setFormError('Please log in again to resend your verification email.');
      setStep('form');
      return;
    }
    setFormError('');
    setStatusMessage('');
    setSending(true);
    try {
      await sendEmailVerification(target, { url: `${window.location.origin}/login` });
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setStatusMessage(`A new verification email was sent to ${target.email}. Please check your inbox.`);
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSending(false);
    }
  };

  /* ── Password Reset ─────────────────────────────────────────────────────── */
  const handlePasswordReset = async (e) => {
    e.preventDefault();
    const email = contact.trim();
    if (!isFirebaseConfigured || !auth) {
      setFormError('Firebase Authentication is not configured. Check VITE_FIREBASE_* variables in client/.env.');
      return;
    }
    if (!email) {
      setFormError('Please enter your email address.');
      return;
    }

    setFormError('');
    setStatusMessage('');
    setSending(true);
    try {
      await sendPasswordResetEmail(auth, email, { url: `${window.location.origin}/login` });
      setStatusMessage(`Password reset email sent to ${email}. Check your inbox (and spam folder) to set a new password.`);
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSending(false);
    }
  };

  /* ── Return to Login form cleanly ───────────────────────────────────────── */
  const handleBackToForm = async () => {
    if (auth?.currentUser && !auth.currentUser.emailVerified) {
      try {
        await signOut(auth);
      } catch {
        // Ignore signOut cleanup errors
      }
    }
    setPendingUser(null);
    setActiveTab('login');
    setName('');
    setStep('form');
    setFormError('');
    setStatusMessage('');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Organic Background Blobs */}
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', top: '-10%', left: '-10%',
          width: '50vw', height: '50vw',
          background: 'radial-gradient(circle, rgba(139,168,142,0.15) 0%, rgba(139,168,142,0) 70%)',
          borderRadius: '50%', zIndex: 0, filter: 'blur(40px)',
        }}
      />
      <div
        className="pointer-events-none"
        style={{
          position: 'absolute', bottom: '-20%', right: '-10%',
          width: '60vw', height: '60vw',
          background: 'radial-gradient(circle, rgba(167,153,183,0.1) 0%, rgba(167,153,183,0) 70%)',
          borderRadius: '50%', zIndex: 0, filter: 'blur(60px)',
        }}
      />

      <div
        className="w-full max-w-md relative z-10"
        style={{ background: '#ffffff', boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)', borderRadius: '32px', padding: '2rem', border: '1px solid #e4e2de', overflow: 'hidden' }}
      >
        {/* Branding */}
        <div className="text-center mb-8">
          <h1 className="font-headline-lg text-headline-lg text-primary mb-2">A Place to Breathe</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Your safe space for healing.</p>
        </div>

        {/* Gentle Illustration */}
        <div
          className="mx-auto mb-8 overflow-hidden"
          style={{ width: '128px', height: '128px', borderRadius: '50%', boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)', border: '1px solid #efeeea' }}
        >
          <img
            className="w-full h-full object-cover"
            alt="A calming nature sanctuary illustration"
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&auto=format&fit=crop&q=80"
          />
        </div>

        {/* ── STEP: DONE ──────────────────────────────────────────────────── */}
        {step === 'done' && (
          <div className="py-8 text-center space-y-4" role="status" aria-live="polite">
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary">Welcome to the Sanctuary</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {statusMessage || 'Email verified. Taking you to your private sanctuary…'}
            </p>
          </div>
        )}

        {/* ── STEP: PASSWORD RESET ────────────────────────────────────────── */}
        {step === 'reset' && (
          <div className="space-y-5">
            <div className="text-center">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Reset your password</h3>
              <p className="text-sm text-on-surface-variant">
                Enter your account email and Firebase will send you a password reset link.
              </p>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-primary-fixed/40 border border-primary/20 px-4 py-3 text-xs text-on-primary-fixed flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-primary text-base shrink-0">check_circle</span>
                <span>{statusMessage}</span>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="rounded-2xl bg-error-container px-4 py-3 text-xs text-on-error-container flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-error text-base shrink-0">error</span>
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handlePasswordReset} className="space-y-4">
              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 ml-4" htmlFor="reset-email">
                  Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={contact}
                  onChange={(e) => { setContact(e.target.value); setFormError(''); }}
                  className="w-full bg-[#fbf9f5] border border-outline-variant/40 rounded-full px-6 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-primary text-on-primary font-label-md py-4 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {sending ? 'Sending reset link…' : 'Send Password Reset Email'}
              </button>
            </form>

            <div className="text-center">
              <button
                type="button"
                onClick={handleBackToForm}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Back to Login
              </button>
            </div>
          </div>
        )}

        {/* ── STEP: PENDING EMAIL VERIFICATION ────────────────────────────── */}
        {step === 'pending' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-2xl">mark_email_read</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Verify your email</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                Please verify <strong className="text-on-surface">{pendingUser?.email || contact}</strong> before entering the sanctuary.
              </p>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-primary-fixed/40 border border-primary/20 px-4 py-3 text-xs text-on-primary-fixed flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-primary text-base shrink-0">check_circle</span>
                <span>{statusMessage}</span>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="rounded-2xl bg-error-container px-4 py-3 text-xs text-on-error-container flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-error text-base shrink-0">error</span>
                <span>{formError}</span>
              </div>
            )}

            <button
              type="button"
              disabled={verifying}
              onClick={handleCheckVerified}
              className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {verifying ? 'Checking verification…' : "I've verified my email"}
            </button>

            <div className="text-center space-y-2">
              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0 || sending}
                className="text-primary font-body-md text-body-md hover:underline transition-colors text-sm disabled:text-on-surface-variant disabled:no-underline disabled:cursor-not-allowed"
              >
                {sending
                  ? 'Sending…'
                  : cooldown > 0
                  ? `Resend verification email (${cooldown}s)`
                  : 'Resend verification email'}
              </button>
              <span className="text-on-surface-variant mx-2 text-sm">·</span>
              <button
                type="button"
                onClick={handleBackToForm}
                className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors text-sm"
              >
                Back to Login
              </button>
            </div>
          </div>
        )}

        {/* ── STEP: FORM ──────────────────────────────────────────────────── */}
        {step === 'form' && (
          <>
            {/* Toggle Login / Join Us */}
            <div className="flex bg-surface-container rounded-full p-1 mb-6" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'login'}
                onClick={() => { setActiveTab('login'); setName(''); setFormError(''); setStatusMessage(''); }}
                className={`flex-1 py-3 px-6 rounded-full font-label-md text-label-md transition-all duration-300 ease-in-out ${
                  activeTab === 'login' ? 'bg-white text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
                style={activeTab === 'login' ? { boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)' } : {}}
              >
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'join'}
                onClick={() => { setActiveTab('join'); setFormError(''); setStatusMessage(''); }}
                className={`flex-1 py-3 px-6 rounded-full font-label-md text-label-md transition-all duration-300 ease-in-out ${
                  activeTab === 'join' ? 'bg-white text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
                style={activeTab === 'join' ? { boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)' } : {}}
              >
                Join Us
              </button>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 rounded-2xl bg-primary-fixed/40 border border-primary/20 px-4 py-3 text-xs text-on-primary-fixed flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-primary text-base shrink-0">check_circle</span>
                <span>{statusMessage}</span>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="mb-5 rounded-2xl bg-error-container px-4 py-3 text-xs text-on-error-container flex items-start gap-2"
              >
                <span className="material-symbols-outlined text-error text-base shrink-0">error</span>
                <span>{formError}</span>
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {activeTab === 'join' && (
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 ml-4" htmlFor="name">
                    Preferred Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="How should we call you?"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setFormError(''); }}
                    className="w-full bg-surface-bright border border-outline-variant/40 rounded-full px-6 py-4 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
                    style={{ backgroundColor: '#fbf9f5' }}
                  />
                </div>
              )}

              <div>
                <label className="block font-label-md text-label-md text-on-surface-variant mb-2 ml-4" htmlFor="contact">
                  Email Address
                </label>
                <input
                  id="contact"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={contact}
                  onChange={(e) => { setContact(e.target.value); setFormError(''); }}
                  className="w-full bg-surface-bright border border-outline-variant/40 rounded-full px-6 py-4 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
                  style={{ backgroundColor: '#fbf9f5' }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2 px-4">
                  <label className="block font-label-md text-label-md text-on-surface-variant" htmlFor="password">
                    Password
                  </label>
                  {activeTab === 'login' && (
                    <button
                      type="button"
                      onClick={() => { setStep('reset'); setFormError(''); setStatusMessage(''); }}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setFormError(''); }}
                  className="w-full bg-surface-bright border border-outline-variant/40 rounded-full px-6 py-4 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
                  style={{ backgroundColor: '#fbf9f5' }}
                />
                <p className="font-body-md text-on-surface-variant mt-2 ml-4 opacity-70" style={{ fontSize: '13px' }}>
                  {activeTab === 'join'
                    ? "We'll send a verification email via Firebase before granting access."
                    : 'Only verified email addresses can sign in.'}
                </p>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group disabled:opacity-60"
                style={{ boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)' }}
              >
                {sending ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                    <span>{activeTab === 'join' ? 'Creating account…' : 'Signing in…'}</span>
                  </>
                ) : (
                  <>
                    <span>{activeTab === 'join' ? 'Create Account & Verify Email' : 'Sign In'}</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            {/* Guest Link */}
            <div className="mt-8 text-center">
              <Link
                to="/explore"
                className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors inline-block border-b border-transparent hover:border-primary pb-1"
              >
                Continue as Guest
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
