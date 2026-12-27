import type { Language } from '../config/wedding';

const MAX_GUEST_NAME_LENGTH = 60;

export function sanitizeGuestName(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/\s+/g, ' ').replace(/[<>]/g, '').trim();
  if (!cleaned) return null;
  return cleaned.slice(0, MAX_GUEST_NAME_LENGTH);
}

export function readInitialGuestName(): string | null {
  const params = new URLSearchParams(window.location.search);
  return sanitizeGuestName(params.get('to') ?? params.get('guest'));
}

export function readInitialLanguage(): Language {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get('lang');
  return lang === 'hi' ? 'hi' : 'en';
}

export function isStudioRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  return path === '/studio' || params.has('studio');
}

export function buildGuestInviteUrl(baseUrl: string, name: string, lang: Language): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const params = new URLSearchParams();
  const safeName = sanitizeGuestName(name);
  if (safeName) params.set('to', safeName);
  if (lang === 'hi') params.set('lang', 'hi');
  const query = params.toString();
  return query ? `${cleanBase}/?${query}` : `${cleanBase}/`;
}

export function buildWhatsAppShareMessage(name: string, inviteUrl: string, lang: Language): string {
  const safeName = sanitizeGuestName(name);
  if (lang === 'hi') {
    const salutation = safeName ? `सादर नमस्ते *${safeName}*,` : 'सादर नमस्ते,';
    return [
      salutation,
      '',
      '॥ श्री गणेशाय नमः ॥',
      'शर्मा परिवार आपको एवं आपके परिवार को *वैशाली संग दीपांशु* के शुभ विवाह समारोह में सादर आमंत्रित करता है।',
      '',
      'दिनांक: सोमवार, 18 जनवरी 2027',
      'स्थान: वेडिंग क्राउन बैंक्वेट, सेक्टर-74, नोएडा',
      '',
      `आपका व्यक्तिगत डिजिटल निमंत्रण यहाँ देखें:`,
      inviteUrl,
      '',
      'सादर,',
      'श्रीमती पूजा एवं श्री महेश शर्मा',
    ].join('\n');
  }

  const salutation = safeName ? `Namaste *${safeName}*,` : 'Namaste,';
  return [
    salutation,
    '',
    'With the blessings of the Sharma family, Mrs. Pooja & Mr. Mahesh Sharma cordially invite you and your family to celebrate the wedding of *Vaishali & Deepanshu*.',
    '',
    'Date: Monday, 18 January 2027',
    'Venue: Wedding Crown Banquet, Sector-74, Noida',
    '',
    'Open your personal wedding invitation:',
    inviteUrl,
    '',
    'With warm regards,',
    'Sharma Family',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const encoded = encodeURIComponent(message);
  if (phoneNumber) {
    return `https://wa.me/${phoneNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
