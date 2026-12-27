import { useState } from 'react';
import { m } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { GaneshaEmblem, JharokhaArchFrame, OrnamentalDivider } from './RoyalArt';
import { LanguageToggle } from './LanguageToggle';

interface PalaceDoorIntroProps {
  guestName: string | null;
  language: Language;
  onToggleLanguage: () => void;
  onRevealStart: () => void;
  onComplete: () => void;
}

const GRAND_DOOR_EASE = [0.65, 0, 0.25, 1] as const;

export function PalaceDoorIntro({
  guestName,
  language,
  onToggleLanguage,
  onRevealStart,
  onComplete,
}: PalaceDoorIntroProps) {
  const [opening, setOpening] = useState(false);
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';
  const bride = WEDDING_CONFIG.couple.bride[language];
  const groom = WEDDING_CONFIG.couple.groom[language];
  const displayGuest = guestName ?? t.gateDefaultGuest;

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onRevealStart();
    window.setTimeout(() => {
      onComplete();
    }, 3250);
  };

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${
        opening ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-label={t.gateCta}
    >
      <m.div
        animate={opening ? { x: '-100%' } : { x: '0%' }}
        transition={{ duration: 2.35, delay: 0.65, ease: GRAND_DOOR_EASE }}
        className="palace-door-panel absolute inset-y-0 left-0 w-1/2 shadow-[8px_0_48px_rgba(0,0,0,0.72)]"
      >
        <div className="pointer-events-none absolute inset-y-4 left-4 right-0 border-y border-l border-gold-champagne/25" />
        <m.div
          animate={{ opacity: opening ? 0.8 : 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold-pale to-transparent"
        />
      </m.div>

      <m.div
        animate={opening ? { x: '100%' } : { x: '0%' }}
        transition={{ duration: 2.35, delay: 0.65, ease: GRAND_DOOR_EASE }}
        className="palace-door-panel absolute inset-y-0 right-0 w-1/2 shadow-[-8px_0_48px_rgba(0,0,0,0.72)]"
      >
        <div className="pointer-events-none absolute inset-y-4 left-0 right-4 border-y border-r border-gold-champagne/25" />
        <m.div
          animate={{ opacity: opening ? 0.8 : 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-gold-pale to-transparent"
        />
      </m.div>

      <m.div
        animate={opening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(223,192,122,0.4)_0%,rgba(223,192,122,0)_20%,rgba(223,192,122,0)_80%,rgba(223,192,122,0.4)_100%)]"
        aria-hidden="true"
      />

      {opening && (
        <>
          <m.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.45, ease: 'easeInOut', times: [0, 0.42, 1] }}
            className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-pale to-transparent shadow-[0_0_24px_rgba(245,229,189,0.85)]"
            aria-hidden="true"
          />
          <m.div
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={{ opacity: [0, 0.8, 0.35, 0], scaleX: [0.2, 1.8, 4.2, 5.5] }}
            transition={{ duration: 2.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 mx-auto w-44 bg-[radial-gradient(ellipse_at_center,rgba(245,229,189,0.52)_0%,rgba(223,192,122,0.18)_44%,transparent_72%)]"
            aria-hidden="true"
          />
        </>
      )}

      <m.div
        animate={opening ? { opacity: 0, y: -10, scale: 0.96 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex h-full w-full max-w-[440px] flex-col items-center justify-center px-8 py-12 text-center"
      >
        <JharokhaArchFrame animated={!opening} />

        <div className="absolute right-4 top-3.5 z-20">
          <LanguageToggle language={language} onToggle={onToggleLanguage} />
        </div>

        <div className="relative z-10 flex w-full max-w-[320px] flex-col items-center">
          <p className="font-hindi text-[13px] tracking-[0.06em] text-gold-soft/95">
            {t.ganeshaHeader}
          </p>

          <GaneshaEmblem className="mt-3.5 h-14 w-14" />

          <div className="editorial-inset mt-6 w-full px-4 py-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-champagne/80">
              {t.gatePrefix}
            </p>
            <p
              className={`mt-2 text-[32px] font-semibold leading-tight text-ivory-pearl ${
                isHindi ? 'font-lang-hi text-[28px]' : 'font-serif'
              }`}
            >
              {displayGuest}
            </p>
            <p
              className={`mt-3 max-w-[260px] mx-auto text-[14px] leading-relaxed text-ivory-cream/85 ${
                isHindi ? 'font-lang-hi' : ''
              }`}
            >
              {t.gateBody}
            </p>
          </div>

          <OrnamentalDivider className="mt-6 h-4 w-40" />

          <p
            className={`mt-3 text-[28px] font-medium tracking-wide text-ivory-pearl ${
              isHindi ? 'font-lang-hi text-[25px]' : 'font-serif'
            }`}
          >
            {bride} <span className="italic text-gold-champagne">{t.heroWith}</span> {groom}
          </p>
          <p className="mt-1.5 text-[12px] font-medium tracking-[0.14em] text-gold-champagne/85">
            {WEDDING_CONFIG.weddingDateDisplay[language].line}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            className="gold-foil-button mt-9 inline-flex w-full max-w-[268px] items-center justify-center gap-3 rounded-full px-8 py-4 text-[12px] font-bold uppercase tracking-[0.2em] shadow-gold-strong focus:outline-none"
            aria-label={t.gateCta}
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-emerald-obsidian/70" aria-hidden="true" />
            <span>{t.gateCta}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-emerald-obsidian/70" aria-hidden="true" />
          </button>
        </div>
      </m.div>
    </div>
  );
}
