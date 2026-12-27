import { useEffect, useMemo, useRef, useState } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { buildGoogleCalendarUrl } from '../lib/calendar';
import { GaneshaEmblem, JharokhaArchFrame, OrnamentalDivider } from './RoyalArt';

interface HeroSectionProps {
  language: Language;
  guestName: string | null;
  revealed: boolean;
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function computeCountdown(targetIso: string): CountdownParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { days, hours, minutes, seconds, done: false };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function HeroSection({ language, guestName, revealed }: HeroSectionProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';
  const sectionRef = useRef<HTMLElement | null>(null);
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(WEDDING_CONFIG.weddingDateIso)
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.55]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(WEDDING_CONFIG.weddingDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mainCalendarEvent = useMemo(
    () => ({
      startIso: '2027-01-18T19:00:00+05:30',
      endIso: '2027-01-18T23:30:00+05:30',
      summary: 'Wedding — Vaishali & Deepanshu',
      location: `${WEDDING_CONFIG.venue.name.en}, ${WEDDING_CONFIG.venue.address.en}`,
      description:
        'Mrs. Pooja & Mr. Mahesh Sharma cordially invite you. Haldi & Ring Ceremony on 17 Jan; Chaak, Barat & Dinner on 18 Jan.',
    }),
    []
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-between px-7 pb-10 pt-20 text-center md:min-h-[820px]"
    >
      <JharokhaArchFrame animated={revealed} />

      <m.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 flex w-full flex-col items-center"
      >
        <p className="font-hindi text-[13px] tracking-[0.06em] text-gold-soft/95">
          {t.ganeshaHeader}
        </p>

        <m.div
          initial={{ scale: 0.92, opacity: 0.8 }}
          animate={revealed ? { scale: 1, opacity: 1 } : { scale: 0.92, opacity: 0.8 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4"
        >
          <GaneshaEmblem className="h-14 w-14" />
        </m.div>

        {guestName && (
          <p className="mt-4 border-y border-gold-champagne/30 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-soft">
            {t.gatePrefix}, {guestName}
          </p>
        )}

        <p
          className={`mt-5 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold-champagne/90 ${
            isHindi ? 'font-lang-hi text-[13px] tracking-[0.05em]' : ''
          }`}
        >
          {t.heroBlessingLine}
        </p>

        <m.div
          initial={{ y: 20, scale: 1.04, opacity: 0.7 }}
          animate={revealed ? { y: 0, scale: 1, opacity: 1 } : { y: 20, scale: 1.04, opacity: 0.7 }}
          transition={{ duration: 1.6, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 flex flex-col items-center"
        >
          <h1
            className={`text-[56px] font-semibold leading-[1.02] tracking-tight text-ivory-pearl ${
              isHindi ? 'font-lang-hi text-[46px] leading-[1.22]' : 'font-serif'
            }`}
          >
            {WEDDING_CONFIG.couple.bride[language]}
          </h1>
          <span
            className={`gold-foil-text my-1.5 text-[36px] leading-none ${
              isHindi ? 'font-lang-hi my-2 text-[22px]' : 'font-serif italic'
            }`}
          >
            {t.heroWith}
          </span>
          <h1
            className={`text-[56px] font-semibold leading-[1.02] tracking-tight text-ivory-pearl ${
              isHindi ? 'font-lang-hi text-[46px] leading-[1.22]' : 'font-serif'
            }`}
          >
            {WEDDING_CONFIG.couple.groom[language]}
          </h1>
        </m.div>

        <OrnamentalDivider className="mt-5 h-4 w-44" />

        <p
          className={`mt-2.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-gold-champagne ${
            isHindi ? 'font-lang-hi text-[14px] tracking-[0.06em]' : ''
          }`}
        >
          {WEDDING_CONFIG.weddingDateDisplay[language].line}
        </p>
      </m.div>

      <m.div
        initial={{ y: 18, opacity: 0.7 }}
        animate={revealed ? { y: 0, opacity: 1 } : { y: 18, opacity: 0.7 }}
        transition={{ duration: 1.25, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="editorial-panel gold-border-sheen relative z-10 mt-10 w-full rounded-[6px] px-5 py-5"
      >
        {countdown.done ? (
          <p className={`text-[15px] font-medium text-gold-soft ${isHindi ? 'font-lang-hi' : ''}`}>
            {t.countdownDone}
          </p>
        ) : (
          <div className="grid grid-cols-4 divide-x divide-gold-champagne/20">
            {[
              { value: pad(countdown.days), label: t.daysLabel },
              { value: pad(countdown.hours), label: t.hrsLabel },
              { value: pad(countdown.minutes), label: t.minLabel },
              { value: pad(countdown.seconds), label: t.secLabel },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center px-1">
                <span className="font-serif text-[30px] font-semibold tabular-nums lining-nums leading-none text-ivory-pearl">
                  {item.value}
                </span>
                <span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-champagne">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5">
          <a
            href={buildGoogleCalendarUrl(mainCalendarEvent)}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-foil-button inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[11.5px] font-bold uppercase tracking-[0.18em]"
          >
            <span>{t.addToCalendar}</span>
          </a>
        </div>
      </m.div>
    </section>
  );
}
