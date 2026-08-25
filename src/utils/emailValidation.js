const PERSONAL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
]);

export function isWorkEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim().toLowerCase();
  const match = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.exec(trimmed);
  if (!match) return false;
  const domain = trimmed.split('@')[1];
  return domain && !PERSONAL_DOMAINS.has(domain);
}

export function normalizeEmail(email) {
  return email?.trim().toLowerCase() ?? '';
}
