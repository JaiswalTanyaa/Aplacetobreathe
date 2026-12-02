const express = require('express');
const router = express.Router();

/**
 * GET /api/auth/status
 * Reports the active authentication provider configuration (Firebase Auth).
 */
router.get('/status', (req, res) => {
  res.json({
    provider: 'firebase',
    projectId: process.env.FIREBASE_PROJECT_ID || 'aplacetobreathe-cd84d',
    status: 'active',
  });
});

/**
 * POST /api/auth/session
 * Records/acknowledges a verified Firebase sign-in on the backend.
 */
router.post('/session', (req, res) => {
  const { uid, email, name, emailVerified } = req.body || {};
  if (!uid || !email) {
    return res.status(400).json({ error: 'uid and email are required' });
  }
  return res.json({
    success: true,
    user: {
      uid,
      email,
      name: name || email.split('@')[0],
      emailVerified: Boolean(emailVerified),
    },
  });
});

module.exports = router;
