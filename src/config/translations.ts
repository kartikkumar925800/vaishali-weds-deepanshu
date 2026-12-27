import type { Language } from './wedding';

export interface Translations {
  ganeshaHeader: string;
  shloka1Line1: string;
  shloka1Line2: string;
  shloka2Line1: string;
  shloka2Line2: string;
  gatePrefix: string;
  gateDefaultGuest: string;
  gateBody: string;
  gateCta: string;
  heroBlessingLine: string;
  heroWith: string;
  daysLabel: string;
  hrsLabel: string;
  minLabel: string;
  secLabel: string;
  countdownDone: string;
  addToCalendar: string;
  scratchEyebrow: string;
  scratchTitle: string;
  scratchPrompt: string;
  scratchHint: string;
  scratchRevealFallback: string;
  scratchDone: string;
  solicitLine: string;
  weddingCeremonyOf: string;
  belovedDaughter: string;
  withWord: string;
  asPerProgramme: string;
  programmeEyebrow: string;
  programmeTitle: string;
  daySun17: string;
  dayMon18: string;
  dressCodeLabel: string;
  addEventCal: string;
  venueEyebrow: string;
  venueTitle: string;
  openInMapsHint: string;
  getDirections: string;
  copyAddress: string;
  copiedToast: string;
  copyFailedToast: string;
  chutkiLabel: string;
  complimentsHeading: string;
  contactHeading: string;
  whatsappLabel: string;
  callLabel: string;
  footerLoveNote: string;
  langToggleLabel: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    ganeshaHeader: '॥ श्री गणेशाय नमः ॥',
    shloka1Line1: 'वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभः ।',
    shloka1Line2: 'निर्विघ्नं कुरु मे देव, सर्वकार्येषु सर्वदा ॥',
    shloka2Line1: 'विघ्न हरण मंगल करण, श्री गणपति महाराज ।',
    shloka2Line2: 'प्रथम निमंत्रण आपको, मेरे पूरण करिये काज ॥',
    gatePrefix: 'Namaste',
    gateDefaultGuest: 'Dear Family & Friends',
    gateBody:
      'With the blessings of the Sharma Family, we warmly invite you to grace the wedding celebration of',
    gateCta: 'Open Invitation',
    heroBlessingLine: 'A Cordial Invitation from the Sharma Family',
    heroWith: '&',
    daysLabel: 'Days',
    hrsLabel: 'Hrs',
    minLabel: 'Min',
    secLabel: 'Sec',
    countdownDone: 'The celebrations have begun',
    addToCalendar: 'Add to Calendar',
    scratchEyebrow: 'Save the Date',
    scratchTitle: 'Auspicious Wedding Date',
    scratchPrompt: 'REVEAL THE DATE',
    scratchHint: 'Tap the royal arch doors to reveal the wedding date',
    scratchRevealFallback: 'Tap to reveal date',
    scratchDone: 'We await your gracious presence',
    solicitLine: 'Solicit your gracious presence and blessings on the auspicious occasion of',
    weddingCeremonyOf: 'Wedding Ceremony',
    belovedDaughter: 'of their beloved daughter',
    withWord: 'with',
    asPerProgramme: 'as per programme below',
    programmeEyebrow: 'Golden Moments',
    programmeTitle: 'Wedding Programme',
    daySun17: 'Sunday · 17th January 2027',
    dayMon18: 'Monday · 18th January 2027',
    dressCodeLabel: 'Dress Code',
    addEventCal: 'Save Date',
    venueEyebrow: 'Location & Directions',
    venueTitle: 'Venue',
    openInMapsHint: 'Tap to open in Google Maps',
    getDirections: 'Open in Google Maps',
    copyAddress: 'Copy Address',
    copiedToast: 'Venue address copied',
    copyFailedToast: 'Could not copy address',
    chutkiLabel: 'Cute Invitation',
    complimentsHeading: 'With Best Compliments From',
    contactHeading: 'Contact Family',
    whatsappLabel: 'WhatsApp',
    callLabel: 'Call',
    footerLoveNote: 'We look forward to celebrating this joyous occasion with you',
    langToggleLabel: 'हिंदी',
  },
  hi: {
    ganeshaHeader: '॥ श्री गणेशाय नमः ॥',
    shloka1Line1: 'वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभः ।',
    shloka1Line2: 'निर्विघ्नं कुरु मे देव, सर्वकार्येषु सर्वदा ॥',
    shloka2Line1: 'विघ्न हरण मंगल करण, श्री गणपति महाराज ।',
    shloka2Line2: 'प्रथम निमंत्रण आपको, मेरे पूरण करिये काज ॥',
    gatePrefix: 'सादर नमस्ते',
    gateDefaultGuest: 'प्रिय परिवार एवं मित्रगण',
    gateBody:
      'शर्मा परिवार के स्नेहपूर्ण आमंत्रण के साथ आप सादर आमंत्रित हैं इस शुभ विवाह उत्सव में',
    gateCta: 'निमंत्रण खोलें',
    heroBlessingLine: 'शर्मा परिवार की ओर से सादर आमंत्रण',
    heroWith: 'संग',
    daysLabel: 'दिन',
    hrsLabel: 'घंटे',
    minLabel: 'मिनट',
    secLabel: 'सेकंड',
    countdownDone: 'शुभ उत्सव का शुभारंभ हो चुका है',
    addToCalendar: 'कैलेंडर में जोड़ें',
    scratchEyebrow: 'तारीख सहेजें',
    scratchTitle: 'शुभ विवाह तिथि',
    scratchPrompt: 'शुभ तिथि देखें',
    scratchHint: 'शुभ विवाह तिथि देखने के लिए शाही द्वार पर टैप करें',
    scratchRevealFallback: 'तिथि देखने के लिए टैप करें',
    scratchDone: 'आपके शुभ आगमन की प्रतीक्षा रहेगी',
    solicitLine: 'आपकी स्नेहिल उपस्थिति एवं आशीर्वाद की आकांक्षा सहित शुभ अवसर',
    weddingCeremonyOf: 'शुभ विवाह समारोह',
    belovedDaughter: 'अपनी सुपुत्री',
    withWord: 'संग',
    asPerProgramme: 'कार्यक्रम निम्नानुसार',
    programmeEyebrow: 'मांगलिक कार्यक्रम',
    programmeTitle: 'विवाह उत्सव विवरण',
    daySun17: 'रविवार · 17 जनवरी 2027',
    dayMon18: 'सोमवार · 18 जनवरी 2027',
    dressCodeLabel: 'ड्रेस कोड',
    addEventCal: 'कैलेंडर',
    venueEyebrow: 'स्थान एवं दिशा-निर्देश',
    venueTitle: 'विवाह स्थल',
    openInMapsHint: 'गूगल मैप्स में खोलने के लिए टैप करें',
    getDirections: 'गूगल मैप्स में खोलें',
    copyAddress: 'पता कॉपी करें',
    copiedToast: 'विवाह स्थल का पता कॉपी हो गया',
    copyFailedToast: 'पता कॉपी नहीं हो सका',
    chutkiLabel: 'प्यारा सा न्योता',
    complimentsHeading: 'विनीत एवं शुभचिंतक',
    contactHeading: 'परिवार से संपर्क करें',
    whatsappLabel: 'व्हाट्सएप',
    callLabel: 'कॉल करें',
    footerLoveNote: 'इस पावन अवसर पर आपके सपरिवार आगमन की हमें हार्दिक प्रतीक्षा रहेगी',
    langToggleLabel: 'English',
  },
};
