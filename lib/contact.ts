export const CONTACT_LIMITS = { name: 100, email: 200, subject: 200, message: 5000 } as const;

// No characters that could split one address into several (<>,;") or break a header line.
export const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
