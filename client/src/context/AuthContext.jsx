import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';

/**
 * AuthContext
 * ──────────
 * Provides `user`, `login(userData)`, and `logout()` to the whole app,
 * synced with Firebase Authentication (`onAuthStateChanged`).
 */

const AuthContext = createContext(null);

function readSession() {
  try {
    const raw = sessionStorage.getItem('auth_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function formatUser(userData) {
  const email = (userData.email || '').trim();
  const rawName = (userData.name || userData.displayName || '').trim();
  const emailPrefix = email.split('@')[0];
  const resolvedName =
    rawName ||
    (emailPrefix ? emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1) : email) ||
    'User';

  return {
    uid: userData.uid || null,
    name: resolvedName,
    email,
    emailVerified: Boolean(userData.emailVerified),
    initials: resolvedName.charAt(0).toUpperCase(),
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  useEffect(() => {
    if (!auth) return undefined;
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser && firebaseUser.emailVerified) {
        const formatted = formatUser(firebaseUser);
        sessionStorage.setItem('auth_user', JSON.stringify(formatted));
        setUser(formatted);
      } else if (!firebaseUser) {
        sessionStorage.removeItem('auth_user');
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const login = useCallback((userData) => {
    const formatted = formatUser(userData);
    sessionStorage.setItem('auth_user', JSON.stringify(formatted));
    setUser(formatted);
  }, []);

  const logout = useCallback(async () => {
    sessionStorage.removeItem('auth_user');
    setUser(null);
    if (auth) {
      try {
        await signOut(auth);
      } catch {
        // Ignore signOut errors if already signed out
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
