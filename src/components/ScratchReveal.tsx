import { useCallback, useState } from 'react';
import { m } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { GaneshaEmblem, OrnamentalDivider } from './RoyalArt';

interface ScratchRevealProps {
  language: Language;
}

const GRAND_SHUTTER_EASE = [0.65, 0, 0.25, 1] as const;

export function ScratchReveal({ language }: ScratchRevealProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';
  const [opening, setOpening] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const fireCelebration = useCallback(async () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const { default: confetti } = await import('canvas-confetti');
    confetti({
      particleCount: 52,
      spread: 68,
      origin: { y: 0.6 },
      colors: ['#DFC07A', '#F5E5BD', '#B8924A', '#F7F2E8'],
      ticks: 220,
      disableForReducedMotion: true,
    });
  }, []);

  const handleUnveil = () => {
    if (opening || revealed) return;
    setOpening(true);
    window.setTimeout(() => {
      void fireCelebration();
    }, 1150);
    window.setTimeout(() => {
      setRevealed(true);
    }, 2400);
  };

  const dateInfo = WEDDING_CONFIG.weddingDateDisplay[language];

  return (
    <section className="relative z-10 px-6 py-16 text-center">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-champagne/75">
          {t.scratchEyebrow}
        </p>
        <h2
          className={`mt-2 text-[34px] font-semibold leading-tight text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[26px]' : 'font-serif'
          }`}
        >
          {t.scratchTitle}
        </h2>
        <OrnamentalDivider animated className="mx-auto mt-3.5 h-4 w-36" />

        <div className="gold-border-sheen relative mx-auto mt-8 h-[312px] w-full max-w-[284px] overflow-hidden rounded-t-[142px] rounded-b-[10px] border-2 border-gold-champagne/75 bg-ivory-pearl shadow-[0_22px_60px_rgba(0,0,0,0.48)]">
          <m.div
            animate={opening ? { scale: 1, opacity: 1 } : { scale: 0.94, opacity: 0.9 }}
            transition={{ duration: 2.0, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col items-center justify-center px-6 text-emerald-velvet"
          >
            <GaneshaEmblem className="h-10 w-10 opacity-90" />
            <p
              className={`mt-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-deep ${
                isHindi ? 'font-lang-hi text-[14px] tracking-[0.04em]' : ''
              }`}
            >
              {dateInfo.day}
            </p>
            <p className="mt-1 font-serif text-[78px] font-bold leading-none text-emerald-velvet">
              {dateInfo.date}
            </p>
            <p
              className={`mt-1 text-[26px] font-semibold italic text-emerald-deep ${
                isHindi ? 'font-lang-hi not-italic' : 'font-serif'
              }`}
            >
              {dateInfo.month}
            </p>
            <p className="mt-0.5 text-[14px] font-semibold tracking-[0.22em] text-gold-deep">
              {dateInfo.year}
            </p>
            <div className="my-3.5 h-px w-20 bg-gold-antique/50" />
            <p className="text-[13px] font-medium text-emerald-velvet/90">
              {WEDDING_CONFIG.venue.name[language]}
            </p>
          </m.div>

          <m.div
            aria-hidden="true"
            animate={opening ? { x: '-102%' } : { x: '0%' }}
            transition={{ duration: 2.0, delay: 0.45, ease: GRAND_SHUTTER_EASE }}
            className="palace-door-panel absolute inset-y-0 left-0 w-1/2 border-r border-gold-champagne/40"
          >
            <div className="pointer-events-none absolute inset-y-3 left-2.5 right-1 rounded-tl-[134px] border-y border-l border-gold-champagne/30" />
          </m.div>

          <m.div
            aria-hidden="true"
            animate={opening ? { x: '102%' } : { x: '0%' }}
            transition={{ duration: 2.0, delay: 0.45, ease: GRAND_SHUTTER_EASE }}
            className="palace-door-panel absolute inset-y-0 right-0 w-1/2 border-l border-gold-champagne/40"
          >
            <div className="pointer-events-none absolute inset-y-3 left-1 right-2.5 rounded-tr-[134px] border-y border-r border-gold-champagne/30" />
          </m.div>

          {opening && !revealed && (
            <m.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: [0, 1, 1], opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, ease: 'easeInOut', times: [0, 0.4, 1] }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-pale to-transparent shadow-[0_0_24px_rgba(245,229,189,0.9)]"
              aria-hidden="true"
            />
          )}

          {!opening && (
            <button
              type="button"
              onClick={handleUnveil}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3.5 px-5 text-center transition hover:bg-gold-champagne/[0.04] focus:outline-none"
              aria-label={t.scratchPrompt}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-champagne/75 bg-emerald-obsidian/85 shadow-gold-strong">
                <span className="h-3 w-3 rotate-45 border border-gold-soft bg-gold-champagne/35" />
              </span>
              <span className="gold-foil-button rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] shadow-gold">
                {t.scratchPrompt}
              </span>
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-col items-center gap-2">
          {opening ? (
            <m.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2 }}
              className={`italic text-gold-soft ${
                isHindi ? 'font-lang-hi not-italic text-[14.5px]' : 'font-serif text-[19px]'
              }`}
            >
              {t.scratchDone}
            </m.p>
          ) : (
            <p className={`text-[13px] text-ivory-muted ${isHindi ? 'font-lang-hi' : ''}`}>
              {t.scratchHint}
            </p>
          )}
        </div>
      </m.div>
    </section>
  );
}
