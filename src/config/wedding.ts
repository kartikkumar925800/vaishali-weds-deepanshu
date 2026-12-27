export type Language = 'en' | 'hi';

export interface WeddingEvent {
  id: string;
  dayKey: 'sun17' | 'mon18';
  icon: 'haldi' | 'ring' | 'chaak' | 'baraat' | 'dinner' | 'vidai';
  timeDisplay: { en: string; hi: string };
  title: { en: string; hi: string };
  location: { en: string; hi: string };
  dressCode?: { en: string; hi: string; swatch: string };
  calendar?: {
    startIso: string;
    endIso: string;
    summary: string;
    location: string;
    description: string;
  };
}

export const WEDDING_CONFIG = {
  couple: {
    bride: { en: 'Vaishali', hi: 'वैशाली' },
    groom: { en: 'Deepanshu', hi: 'दीपांशु' },
  },
  weddingDateIso: '2027-01-18T19:00:00+05:30',
  weddingDateDisplay: {
    en: { day: 'Monday', date: '18', month: 'January', year: '2027', line: '18 January 2027 · Noida' },
    hi: { day: 'सोमवार', date: '18', month: 'जनवरी', year: '2027', line: '18 जनवरी 2027 · नोएडा' },
  },
  families: {
    hosts: {
      en: 'Mrs. Pooja & Mr. Mahesh Sharma',
      hi: 'श्रीमती पूजा एवं श्री महेश शर्मा',
    },
    brideGrandparents: {
      en: 'Granddaughter of Late Smt. Laxmi Devi & Late Sh. Om Prakash',
      hi: 'सुपौत्री स्व. श्रीमती लक्ष्मी देवी एवं स्व. श्री ओम प्रकाश',
    },
    groomParents: {
      en: 'Son of Mrs. Bala & Mr. Satya Narayan Maheshwari',
      hi: 'सुपुत्र श्रीमती बाला एवं श्री सत्य नारायण माहेश्वरी',
    },
    compliments: {
      en: 'Mrs. Pooja & Mr. Mahesh Sharma',
      hi: 'श्रीमती पूजा एवं श्री महेश शर्मा',
    },
  },
  venue: {
    name: { en: 'Wedding Crown Banquet', hi: 'वेडिंग क्राउन बैंक्वेट' },
    address: {
      en: 'Sector-74, Near Ivy Country, Noida, U.P.',
      hi: 'सेक्टर-74, आइवी कंट्री के पास, नोएडा, उ.प्र.',
    },
    mapsUrl: 'https://maps.app.goo.gl/yTAqq3sf8WSuriW49',
  },
  audio: {
    enabled: true,
    src: '/audio/wedding-theme.mp3',
    label: { en: 'Krishna Flute', hi: 'कृष्ण बांसुरी' },
  },
  studio: {
    routePath: '/studio',
    defaultSiteUrl: 'https://vaishali-weds-deepanshu.vercel.app',
    // SHA-256 of default PIN "1801" — override securely via VITE_SHARE_PIN_HASH in Vercel
    defaultPinHash: '22f2c8e194c42ba73d51ad92a2b9a45fa29d012298b17e816190347af802e38f',
  },
  chutki: {
    greeting: { en: 'Woof Woof!', hi: 'वूफ वूफ!' },
    name: { en: 'Chutki', hi: 'छुटकी' },
  },
  events: [
    {
      id: 'haldi',
      dayKey: 'sun17',
      icon: 'haldi',
      timeDisplay: { en: '12:30 PM Onwards', hi: 'दोपहर 12:30 बजे से' },
      title: { en: 'Haldi', hi: 'हल्दी' },
      location: { en: 'Pool Side · Wedding Crown Banquet', hi: 'पूल साइड · वेडिंग क्राउन बैंक्वेट' },
      dressCode: {
        en: 'Mint Green Style',
        hi: 'मिंट ग्रीन स्टाइल',
        swatch: '#9EE0C2',
      },
      calendar: {
        startIso: '2027-01-17T12:30:00+05:30',
        endIso: '2027-01-17T15:30:00+05:30',
        summary: 'Haldi — Vaishali & Deepanshu',
        location: 'Pool Side, Wedding Crown Banquet, Sector-74, Near Ivy Country, Noida, U.P.',
        description: 'Dress Code: Mint Green Style. Hosted by Mrs. Pooja & Mr. Mahesh Sharma.',
      },
    },
    {
      id: 'ring',
      dayKey: 'sun17',
      icon: 'ring',
      timeDisplay: { en: '6:30 PM Onwards', hi: 'शाम 6:30 बजे से' },
      title: { en: 'Ring Ceremony', hi: 'रिंग सेरेमनी' },
      location: { en: 'Platinum Hall · Wedding Crown Banquet', hi: 'प्लैटिनम हॉल · वेडिंग क्राउन बैंक्वेट' },
      calendar: {
        startIso: '2027-01-17T18:30:00+05:30',
        endIso: '2027-01-17T22:30:00+05:30',
        summary: 'Ring Ceremony — Vaishali & Deepanshu',
        location: 'Platinum Hall, Wedding Crown Banquet, Sector-74, Near Ivy Country, Noida, U.P.',
        description: 'Evening celebrations hosted by Mrs. Pooja & Mr. Mahesh Sharma.',
      },
    },
    {
      id: 'chaak',
      dayKey: 'mon18',
      icon: 'chaak',
      timeDisplay: { en: '11:00 AM', hi: 'सुबह 11:00 बजे' },
      title: { en: 'Chaak', hi: 'चाक' },
      location: { en: 'Sector-74, Near Ivy Country, Noida', hi: 'सेक्टर-74, आइवी कंट्री के पास, नोएडा' },
      calendar: {
        startIso: '2027-01-18T11:00:00+05:30',
        endIso: '2027-01-18T13:30:00+05:30',
        summary: 'Chaak — Vaishali & Deepanshu',
        location: 'Wedding Crown Banquet, Sector-74, Near Ivy Country, Noida, U.P.',
        description: 'Auspicious morning ceremony hosted by Mrs. Pooja & Mr. Mahesh Sharma.',
      },
    },
    {
      id: 'baraat',
      dayKey: 'mon18',
      icon: 'baraat',
      timeDisplay: { en: '7:00 PM', hi: 'शाम 7:00 बजे' },
      title: { en: 'Reception of Barat', hi: 'बारात स्वागत' },
      location: { en: 'Wedding Crown Banquet, Noida', hi: 'वेडिंग क्राउन बैंक्वेट, नोएडा' },
      calendar: {
        startIso: '2027-01-18T19:00:00+05:30',
        endIso: '2027-01-18T23:30:00+05:30',
        summary: 'Wedding — Vaishali & Deepanshu',
        location: 'Wedding Crown Banquet, Sector-74, Near Ivy Country, Noida, U.P.',
        description: 'Reception of Barat at 7:00 PM, Dinner at 8:00 PM, Vidai — Taaron Ki Chhaon Mein.',
      },
    },
    {
      id: 'dinner',
      dayKey: 'mon18',
      icon: 'dinner',
      timeDisplay: { en: '8:00 PM', hi: 'रात 8:00 बजे' },
      title: { en: 'Dinner', hi: 'प्रीतिभोज' },
      location: { en: 'Wedding Crown Banquet, Noida', hi: 'वेडिंग क्राउन बैंक्वेट, नोएडा' },
    },
    {
      id: 'vidai',
      dayKey: 'mon18',
      icon: 'vidai',
      timeDisplay: { en: 'Taaron Ki Chhaon Mein', hi: 'तारों की छांव में' },
      title: { en: 'Vidai', hi: 'विदाई' },
      location: { en: 'Wedding Crown Banquet, Noida', hi: 'वेडिंग क्राउन बैंक्वेट, नोएडा' },
    },
  ] satisfies WeddingEvent[],
};
