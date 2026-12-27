import { m } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { DiyaGlow, OrnamentalDivider } from './RoyalArt';

interface FamilyFooterProps {
  language: Language;
  onReplayOpening?: () => void;
}

export function FamilyFooter({ language, onReplayOpening }: FamilyFooterProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';

  return (
    <footer className="relative z-10 px-6 pb-16 pt-12 text-center">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="editorial-panel rounded-[6px] px-6 py-10"
      >
        <p
          className={`italic leading-relaxed text-gold-soft ${
            isHindi ? 'font-lang-hi not-italic text-[14.5px]' : 'font-serif text-[20px]'
          }`}
        >
          {t.footerLoveNote}
        </p>

        <OrnamentalDivider animated className="mx-auto my-6 h-4 w-36" />

        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-champagne/75">
            {t.complimentsHeading}
          </p>
          <p
            className={`mt-2.5 font-semibold leading-snug text-ivory-pearl ${
              isHindi ? 'font-lang-hi text-[18px]' : 'font-serif text-[21px]'
            }`}
          >
            {WEDDING_CONFIG.families.compliments[language]}
          </p>
        </div>
      </m.div>

      <m.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-14 flex flex-col items-center gap-3"
      >
        <div
          className="animate-diya-aura pointer-events-none -top-10 absolute h-36 w-64 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(223,192,122,0.22)_0%,transparent_72%)]"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-center gap-6">
          <m.div
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <DiyaGlow className="h-8 w-8" delay="0s" />
          </m.div>
          <m.div
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.28 }}
          >
            <DiyaGlow className="h-11 w-11" delay="0.7s" />
          </m.div>
          <m.div
            initial={{ opacity: 0, scale: 0.75 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.48 }}
          >
            <DiyaGlow className="h-8 w-8" delay="1.3s" />
          </m.div>
        </div>

        <p
          className={`gold-foil-text text-[28px] font-semibold tracking-wide ${
            isHindi ? 'font-lang-hi text-[24px]' : 'font-serif'
          }`}
        >
          {WEDDING_CONFIG.couple.bride[language]}{' '}
          <span className={isHindi ? 'text-[19px] font-normal' : 'italic'}>
            {t.heroWith}
          </span>{' '}
          {WEDDING_CONFIG.couple.groom[language]}
        </p>
        <p className="text-[12px] tracking-[0.26em] text-ivory-muted">
          18 · 01 · 2027
        </p>

        {onReplayOpening && (
          <button
            type="button"
            onClick={onReplayOpening}
            className="mt-4 inline-flex items-center gap-1.5 border-b border-gold-champagne/35 pb-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-gold-champagne/80 transition hover:border-gold-champagne hover:text-gold-soft"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>{language === 'hi' ? 'निमंत्रण पुनः खोलें' : 'Replay Opening'}</span>
          </button>
        )}
      </m.div>
    </footer>
  );
}
