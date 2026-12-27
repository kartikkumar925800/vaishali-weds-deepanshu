import { describe, expect, it } from 'vitest';
import { buildGoogleCalendarUrl } from './calendar';

describe('calendar URL builder', () => {
  it('converts IST timestamps to compact UTC format in Google Calendar links', () => {
    const url = buildGoogleCalendarUrl({
      startIso: '2027-01-18T19:00:00+05:30',
      endIso: '2027-01-18T23:30:00+05:30',
      summary: 'Wedding — Vaishali & Deepanshu',
      location: 'Wedding Crown Banquet, Sector-74, Near Ivy Country, Noida, U.P.',
      description: 'Hosted by Mrs. Pooja & Mr. Mahesh Sharma.',
    });

    const parsed = new URL(url);
    expect(parsed.origin).toBe('https://calendar.google.com');
    expect(parsed.searchParams.get('action')).toBe('TEMPLATE');
    expect(parsed.searchParams.get('dates')).toBe('20270118T133000Z/20270118T180000Z');
    expect(parsed.searchParams.get('ctz')).toBe('Asia/Kolkata');
    expect(parsed.searchParams.get('text')).toBe('Wedding — Vaishali & Deepanshu');
    expect(parsed.searchParams.get('location')).toContain('Ivy Country');
  });
});
