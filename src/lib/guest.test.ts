import { describe, expect, it } from 'vitest';
import {
  buildGuestInviteUrl,
  buildWhatsAppShareMessage,
  buildWhatsAppUrl,
  sanitizeGuestName,
} from './guest';

describe('guest link utilities', () => {
  it('trims extra whitespace and strips angle brackets from guest names', () => {
    expect(sanitizeGuestName('  Sharma   <Ji>  &  Family  ')).toBe('Sharma Ji & Family');
  });

  it('caps excessively long guest names at 60 characters', () => {
    const longName = 'A'.repeat(90);
    expect(sanitizeGuestName(longName)?.length).toBe(60);
  });

  it('returns null for blank or missing guest names', () => {
    expect(sanitizeGuestName('   ')).toBeNull();
    expect(sanitizeGuestName(null)).toBeNull();
  });

  it('builds personalized English and Hindi invitation URLs without trailing slashes', () => {
    expect(buildGuestInviteUrl('https://invite.example.com/', 'Mama Ji & Family', 'en')).toBe(
      'https://invite.example.com/?to=Mama+Ji+%26+Family'
    );
    expect(buildGuestInviteUrl('https://invite.example.com', 'शर्मा परिवार', 'hi')).toBe(
      'https://invite.example.com/?to=%E0%A4%B6%E0%A4%B0%E0%A5%8D%E0%A4%AE%E0%A4%BE+%E0%A4%AA%E0%A4%B0%E0%A4%BF%E0%A4%B5%E0%A4%BE%E0%A4%B0&lang=hi'
    );
  });

  it('formats personalized English and Hindi WhatsApp messages containing the invite URL', () => {
    const url = 'https://invite.example.com/?to=Ramesh+Ji';
    const enMsg = buildWhatsAppShareMessage('Ramesh Ji', url, 'en');
    expect(enMsg).toContain('Namaste *Ramesh Ji*,');
    expect(enMsg).toContain('Vaishali & Deepanshu');
    expect(enMsg).toContain(url);

    const hiMsg = buildWhatsAppShareMessage('रमेश जी', url, 'hi');
    expect(hiMsg).toContain('सादर नमस्ते *रमेश जी*,');
    expect(hiMsg).toContain('वैशाली संग दीपांशु');
    expect(hiMsg).toContain(url);
  });

  it('creates valid WhatsApp share URLs with or without a target phone number', () => {
    expect(buildWhatsAppUrl('Hello World')).toBe('https://wa.me/?text=Hello%20World');
    expect(buildWhatsAppUrl('Namaste', '919911272879')).toBe(
      'https://wa.me/919911272879?text=Namaste'
    );
  });
});
