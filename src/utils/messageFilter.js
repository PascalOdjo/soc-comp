const EMAIL_PATTERN =
  /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const PHONE_PATTERN =
  /(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,4}\)?[\s-]?)?\d{3,4}[\s-]?\d{3,4}/g;

export function validateRestrictedMessage(content) {
  if (!content?.trim()) {
    return { ok: false, reason: 'Message cannot be empty.' };
  }
  if (EMAIL_PATTERN.test(content)) {
    return {
      ok: false,
      reason: 'Email addresses cannot be shared in platform messages.',
    };
  }
  EMAIL_PATTERN.lastIndex = 0;
  if (PHONE_PATTERN.test(content)) {
    return {
      ok: false,
      reason: 'Phone numbers cannot be shared in platform messages.',
    };
  }
  PHONE_PATTERN.lastIndex = 0;
  return { ok: true };
}
