import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
  reload,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const RESEND_COOLDOWN_SECONDS = 30;
const STORAGE_EMAIL_KEY = 'emailForSignIn';
const STORAGE_NAME_KEY = 'nameForSignIn';

function mapFirebaseAuthError(err) {
  const code = err?.code || '';
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/configuration-not-found':
      return 'Firebase Authentication is not enabled yet for this project. Open Firebase Console → Authentication → Get started, then enable Email/Password and Email link (passwordless sign-in).';
    case 'auth/operation-not-allowed':
      return 'Email link or Email/Password sign-in is not enabled in Firebase Console (Authentication → Sign-in method).';
    case 'auth/unauthorized-domain':
      return `This domain (${window.location.hostname}) is not authorized in Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/too-many-requests':
      return 'Too many verification requests. Please wait a moment before trying again.';
    case 'auth/expired-action-code':
      return 'This verification link has expired. Please request a fresh verification link.';
    case 'auth/invalid-action-code':
      return 'This verification link is invalid or has already been used. Please request a new link.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Switch to Login to sign in.';
    case 'auth/weak-password':
      return 'Please choose a password with at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Please check your details and try again.';
    default:
      return err?.message || 'Unable to complete verification. Please try again.';
  }
}

export default function JoinSanctuary() {
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'join'
  const [authMethod, setAuthMethod] = useState('emailLink'); // 'emailLink' | 'password'
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState('form'); // 'form' | 'pending' | 'confirmEmail' | 'done'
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

  /* ── Complete sign-in once Firebase verifies user ───────────────────────── */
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
    setStatusMessage('Email verified! Taking you to your private sanctuary…');
    setStep('done');
    setTimeout(() => navigate('/explore'), 1500);
  };

  /* ── Handle returning from Firebase Passwordless Email Link ─────────────── */
  useEffect(() => {
    if (!auth || !isSignInWithEmailLink(auth, window.location.href)) return;

    const storedEmail = window.localStorage.getItem(STORAGE_EMAIL_KEY) || '';
    const storedName = window.localStorage.getItem(STORAGE_NAME_KEY) || '';

    if (!storedEmail) {
      setStep('confirmEmail');
      setStatusMessage('Please confirm the email address you used to request this link.');
      return;
    }

    setVerifying(true);
    signInWithEmailLink(auth, storedEmail, window.location.href)
      .then(async (result) => {
        window.localStorage.removeItem(STORAGE_EMAIL_KEY);
        window.localStorage.removeItem(STORAGE_NAME_KEY);
        window.history.replaceState({}, document.title, window.location.pathname);
        await finishVerifiedLogin(result.user, storedName);
      })
      .catch((err) => {
        setFormError(mapFirebaseAuthError(err));
        setStep('form');
      })
      .finally(() => {
        setVerifying(false);
      });
  }, []);

  /* ── Send Passwordless Email Link ───────────────────────────────────────── */
  const sendVerificationLink = async (email) => {
    const actionCodeSettings = {
      url: `${window.location.origin}/login`,
      handleCodeInApp: true,
    };
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem(STORAGE_EMAIL_KEY, email);
    if (name.trim()) {
      window.localStorage.setItem(STORAGE_NAME_KEY, name.trim());
    } else {
      window.localStorage.removeItem(STORAGE_NAME_KEY);
    }
    setCooldown(RESEND_COOLDOWN_SECONDS);
    setStep('pending');
    setStatusMessage(`Firebase sent a verification link to ${email}. Check your inbox (and spam folder) and click the link to sign in.`);
  };

  /* ── Step 1: Submit Form ────────────────────────────────────────────────── */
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

    setFormError('');
    setStatusMessage('');
    setSending(true);

    try {
      if (authMethod === 'emailLink') {
        await sendVerificationLink(email);
      } else {
        if (password.length < 6) {
          setFormError('Password must be at least 6 characters.');
          setSending(false);
          return;
        }
        if (activeTab === 'join') {
          const cred = await createUserWithEmailAndPassword(auth, email, password);
          const resolvedName = getResolvedName(email, name);
          await updateProfile(cred.user, { displayName: resolvedName });
          await sendEmailVerification(cred.user, { url: `${window.location.origin}/login` });
          setPendingUser(cred.user);
          setCooldown(RESEND_COOLDOWN_SECONDS);
          setStep('pending');
          setStatusMessage(`Verification email sent to ${email}. Click the link in your inbox, then tap "I've verified my email".`);
        } else {
          const cred = await signInWithEmailAndPassword(auth, email, password);
          if (!cred.user.emailVerified) {
            await sendEmailVerification(cred.user, { url: `${window.location.origin}/login` });
            setPendingUser(cred.user);
            setCooldown(RESEND_COOLDOWN_SECONDS);
            setStep('pending');
            setStatusMessage(`Your email isn't verified yet. We sent a fresh verification email to ${email}.`);
          } else {
            await finishVerifiedLogin(cred.user, name);
          }
        }
      }
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSending(false);
    }
  };

  /* ── Confirm Email when Email Link opened on another device ─────────────── */
  const handleConfirmEmailForLink = async (e) => {
    e.preventDefault();
    const email = contact.trim();
    if (!email) {
      setFormError('Please enter your email address to complete verification.');
      return;
    }
    setFormError('');
    setVerifying(true);
    try {
      const result = await signInWithEmailLink(auth, email, window.location.href);
      window.localStorage.removeItem(STORAGE_EMAIL_KEY);
      window.localStorage.removeItem(STORAGE_NAME_KEY);
      window.history.replaceState({}, document.title, window.location.pathname);
      await finishVerifiedLogin(result.user, name);
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setVerifying(false);
    }
  };

  /* ── Check verification status (Email/Password mode) ────────────────────── */
  const handleCheckVerified = async () => {
    const targetUser = pendingUser || auth?.currentUser;
    if (!targetUser) return;
    setVerifying(true);
    setFormError('');
    try {
      await reload(targetUser);
      if (targetUser.emailVerified) {
        await finishVerifiedLogin(targetUser, name);
      } else {
        setFormError('Email is not verified yet. Please click the verification link in your inbox first.');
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
    setFormError('');
    setStatusMessage('');
    setSending(true);
    try {
      if (authMethod === 'emailLink') {
        await sendVerificationLink(contact.trim());
      } else if (pendingUser || auth.currentUser) {
        const target = pendingUser || auth.currentUser;
        await sendEmailVerification(target, { url: `${window.location.origin}/login` });
        setCooldown(RESEND_COOLDOWN_SECONDS);
        setStatusMessage(`A new verification email was sent to ${target.email}.`);
      }
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSending(false);
    }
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

        {verifying && step === 'form' && (
          <div className="py-6 text-center space-y-3" role="status">
            <span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span>
            <p className="text-sm text-on-surface-variant">Completing Firebase email verification…</p>
          </div>
        )}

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

        {/* ── STEP: CONFIRM EMAIL FOR CROSS-DEVICE LINK ───────────────────── */}
        {step === 'confirmEmail' && (
          <form onSubmit={handleConfirmEmailForLink} className="space-y-5">
            <div className="text-center">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Confirm your email</h3>
              <p className="text-sm text-on-surface-variant">
                Enter the email address where you received this sign-in link to complete verification.
              </p>
            </div>
            {formError && (
              <div role="alert" className="rounded-2xl bg-error-container px-4 py-3 text-xs text-on-error-container flex items-start gap-2">
                <span className="material-symbols-outlined text-error text-base shrink-0">error</span>
                <span>{formError}</span>
              </div>
            )}
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full bg-[#fbf9f5] border border-outline-variant/40 rounded-full px-6 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={verifying}
              className="w-full bg-primary text-on-primary font-label-md py-4 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-60"
            >
              {verifying ? 'Verifying…' : 'Complete Sign In'}
            </button>
          </form>
        )}

        {/* ── STEP: PENDING EMAIL VERIFICATION ────────────────────────────── */}
        {step === 'pending' && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-2xl">mark_email_read</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">Check your inbox</h3>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm">
                Verification email sent to <strong className="text-on-surface">{contact}</strong> via Firebase Auth.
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

            {authMethod === 'password' && (
              <button
                type="button"
                disabled={verifying}
                onClick={handleCheckVerified}
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {verifying ? 'Checking…' : "I've verified my email"}
              </button>
            )}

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
                  ? `Resend email (${cooldown}s)`
                  : 'Resend verification email'}
              </button>
              <span className="text-on-surface-variant mx-2 text-sm">·</span>
              <button
                type="button"
                onClick={() => {
                  setStep('form');
                  setFormError('');
                  setStatusMessage('');
                }}
                className="text-on-surface-variant font-body-md text-body-md hover:text-primary transition-colors text-sm"
              >
                Change email
              </button>
            </div>
          </div>
        )}

        {/* ── STEP: FORM ──────────────────────────────────────────────────── */}
        {step === 'form' && !verifying && (
          <>
            {/* Toggle Login / Join Us */}
            <div className="flex bg-surface-container rounded-full p-1 mb-6" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'login'}
                onClick={() => { setActiveTab('login'); setName(''); setFormError(''); }}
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
                onClick={() => { setActiveTab('join'); setFormError(''); }}
                className={`flex-1 py-3 px-6 rounded-full font-label-md text-label-md transition-all duration-300 ease-in-out ${
                  activeTab === 'join' ? 'bg-white text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
                style={activeTab === 'join' ? { boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)' } : {}}
              >
                Join Us
              </button>
            </div>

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
                <p className="font-body-md text-on-surface-variant mt-2 ml-4 opacity-70" style={{ fontSize: '13px' }}>
                  {authMethod === 'emailLink'
                    ? "We'll send a secure Firebase sign-in verification link to this email."
                    : "We'll verify your email via Firebase Authentication."}
                </p>
              </div>

              {authMethod === 'password' && (
                <div>
                  <label className="block font-label-md text-label-md text-on-surface-variant mb-2 ml-4" htmlFor="password">
                    Password
                  </label>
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
                </div>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-full hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group disabled:opacity-60"
                style={{ boxShadow: '0 20px 40px rgba(139, 168, 142, 0.05)' }}
              >
                {sending ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                    <span>Sending verification…</span>
                  </>
                ) : (
                  <>
                    <span>{authMethod === 'emailLink' ? 'Send Verification Link' : activeTab === 'join' ? 'Create Account & Verify' : 'Sign In'}</span>
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            {/* Toggle Passwordless Link vs Email+Password */}
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => {
                  setAuthMethod((m) => (m === 'emailLink' ? 'password' : 'emailLink'));
                  setFormError('');
                }}
                className="text-xs font-semibold text-primary hover:underline"
              >
                {authMethod === 'emailLink' ? 'Use email & password instead' : 'Use passwordless email link instead'}
              </button>
            </div>

            {/* Guest Link */}
            <div className="mt-6 text-center">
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
