import { m } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { GaneshaEmblem, JharokhaArchFrame, OrnamentalDivider } from './RoyalArt';
import { LanguageToggle } from './LanguageToggle';

interface OpeningGateProps {
  guestName: string | null;
  language: Language;
  onToggleLanguage: () => void;
  onOpen: () => void;
}

export function OpeningGate({ guestName, language, onToggleLanguage, onOpen }: OpeningGateProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';
  const bride = WEDDING_CONFIG.couple.bride[language];
  const groom = WEDDING_CONFIG.couple.groom[language];
  const displayGuest = guestName ?? t.gateDefaultGuest;

  return (
    <m.section
      key="opening-gate"
      initial={{ opacity: 0.94 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-8 py-14 text-center md:min-h-[820px]"
    >
      <JharokhaArchFrame animated />

      <div className="absolute right-6 top-6 z-20">
        <LanguageToggle language={language} onToggle={onToggleLanguage} />
      </div>

      <m.div
        initial={{ opacity: 0.95, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex w-full max-w-[320px] flex-col items-center"
      >
        <p className="font-hindi text-[13px] tracking-[0.06em] text-gold-soft/95">
          {t.ganeshaHeader}
        </p>

        <GaneshaEmblem className="mt-3.5 h-14 w-14" />

        <div className="editorial-inset mt-6 w-full px-4 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-champagne">
            {t.gatePrefix}
          </p>
          <p
            className={`mt-1.5 text-[30px] font-semibold leading-tight text-ivory-pearl ${
              isHindi ? 'font-lang-hi' : 'font-serif'
            }`}
          >
            {displayGuest}
          </p>
          <p
            className={`mt-3 text-[13.5px] leading-relaxed text-ivory-cream/90 ${
              isHindi ? 'font-lang-hi' : ''
            }`}
          >
            {t.gateBody}
          </p>
        </div>

        <OrnamentalDivider className="mt-6 h-4 w-40" />

        <p
          className={`mt-2.5 text-[27px] font-medium tracking-wide text-ivory-pearl ${
            isHindi ? 'font-lang-hi' : 'font-serif'
          }`}
        >
          {bride} <span className="italic text-gold-champagne">{t.heroWith}</span> {groom}
        </p>
        <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.24em] text-gold-champagne/90">
          {WEDDING_CONFIG.weddingDateDisplay[language].line}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="gold-foil-button mt-9 inline-flex w-full max-w-[268px] items-center justify-center gap-3 rounded-full px-8 py-4 text-[12px] font-bold uppercase tracking-[0.22em] shadow-gold-strong focus:outline-none"
          aria-label={t.gateCta}
        >
          <span className="h-1.5 w-1.5 rotate-45 bg-emerald-obsidian/70" aria-hidden="true" />
          <span>{t.gateCta}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-emerald-obsidian/70" aria-hidden="true" />
        </button>
      </m.div>
    </m.section>
  );
}
