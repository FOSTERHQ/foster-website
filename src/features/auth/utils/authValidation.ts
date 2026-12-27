const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HAS_UPPER = /[A-Z]/;
const HAS_LOWER = /[a-z]/;
const HAS_DIGIT = /\d/;

export interface PasswordRuleCheck {
  id: 'length' | 'uppercase' | 'lowercase' | 'digit';
  label: string;
  met: boolean;
}

export function normalizeEmailInput(email: string): string {
  return email.trim().toLowerCase();
}

export function validateEmailAddress(email: string): string | null {
  const cleaned = email.trim();
  if (!cleaned) return 'Email address is required.';
  if (cleaned.length > 320 || !EMAIL_PATTERN.test(cleaned)) {
    return 'Enter a valid email address (for example, name@company.com).';
  }
  return null;
}

export function validateDisplayName(name: string): string | null {
  const cleaned = name.trim();
  if (!cleaned) return 'Full name is required.';
  if (cleaned.length < 2) return 'Full name must be at least 2 characters.';
  if (cleaned.length > 100) return 'Full name must be 100 characters or fewer.';
  return null;
}

export function evaluatePasswordRules(password: string): PasswordRuleCheck[] {
  return [
    {
      id: 'length',
      label: 'At least 12 characters',
      met: password.length >= 12 && password.length <= 128,
    },
    {
      id: 'uppercase',
      label: 'One uppercase letter (A–Z)',
      met: HAS_UPPER.test(password),
    },
    {
      id: 'lowercase',
      label: 'One lowercase letter (a–z)',
      met: HAS_LOWER.test(password),
    },
    {
      id: 'digit',
      label: 'One number (0–9)',
      met: HAS_DIGIT.test(password),
    },
  ];
}

export function validatePasswordPolicy(password: string): string | null {
  if (!password) return 'Password is required.';
  if (password.length > 128) return 'Password must be 128 characters or fewer.';
  const checks = evaluatePasswordRules(password);
  const failed = checks.find((rule) => !rule.met);
  if (failed) {
    return `Password must include: ${failed.label.toLowerCase()}.`;
  }
  return null;
}

export function maskEmailAddress(email: string): string {
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex <= 0) return trimmed;
  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  if (local.length <= 2) {
    return `${local[0] ?? '*'}***@${domain}`;
  }
  return `${local[0]}${'*'.repeat(Math.min(5, local.length - 1))}${local[local.length - 1]}@${domain}`;
}
