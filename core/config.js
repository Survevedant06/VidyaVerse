/** App-wide switches. */
export const CONFIG = {
  // Shows the "Demo accounts" helper on the login page. Set false (and delete
  // data/demo-credentials.js) before any real deployment.
  DEMO_MODE: true,
  SESSION_TTL_MS: 12 * 60 * 60 * 1000, // 12 h
  MAX_FAILED_LOGINS: 5,
  LOCKOUT_MS: 30 * 1000,
  NS: 'vv.',
};
