import { m } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { OrnamentalDivider } from './RoyalArt';

interface BlessingsCardProps {
  language: Language;
}

export function BlessingsCard({ language }: BlessingsCardProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';

  return (
    <section className="relative z-10 px-6 py-10 text-center">
      <m.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="editorial-panel rounded-[6px] px-6 py-10"
      >
        <p className="font-hindi text-[13.5px] leading-relaxed text-gold-soft">
          {t.shloka1Line1}
          <br />
          {t.shloka1Line2}
        </p>

        <OrnamentalDivider animated className="mx-auto my-6 h-4 w-36" />

        <h2
          className={`text-[21px] font-semibold leading-snug text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[20px]' : 'font-serif'
          }`}
        >
          {WEDDING_CONFIG.families.hosts[language]}
        </h2>

        <p
          className={`mt-2.5 text-[14px] leading-relaxed text-ivory-cream/90 ${
            isHindi ? 'font-lang-hi' : ''
          }`}
        >
          {t.solicitLine}
        </p>

        <p
          className={`gold-foil-text mt-3.5 text-[30px] font-semibold leading-snug ${
            isHindi ? 'font-lang-hi text-[24px]' : 'font-serif italic'
          }`}
        >
          {t.weddingCeremonyOf}
        </p>

        <p className={`mt-1 text-[13px] text-ivory-muted ${isHindi ? 'font-lang-hi' : ''}`}>
          {t.belovedDaughter}
        </p>

        <h3
          className={`mt-3 text-[42px] font-semibold leading-none text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[34px]' : 'font-serif'
          }`}
        >
          {WEDDING_CONFIG.couple.bride[language]}
        </h3>
        <p
          className={`mt-2 text-[12.5px] leading-relaxed text-gold-soft/90 ${
            isHindi ? 'font-lang-hi' : ''
          }`}
        >
          {WEDDING_CONFIG.families.brideGrandparents[language]}
        </p>

        <p
          className={`my-4 text-[19px] italic text-gold-champagne ${
            isHindi ? 'font-lang-hi not-italic' : 'font-serif'
          }`}
        >
          {t.withWord}
        </p>

        <h3
          className={`text-[42px] font-semibold leading-none text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[34px]' : 'font-serif'
          }`}
        >
          {WEDDING_CONFIG.couple.groom[language]}
        </h3>
        <p
          className={`mt-2 text-[12.5px] leading-relaxed text-gold-soft/90 ${
            isHindi ? 'font-lang-hi' : ''
          }`}
        >
          {WEDDING_CONFIG.families.groomParents[language]}
        </p>

        <OrnamentalDivider animated className="mx-auto mt-6 h-4 w-32" />
        <p
          className={`mt-2.5 text-[11px] uppercase tracking-[0.22em] text-ivory-muted ${
            isHindi ? 'font-lang-hi text-[12.5px] tracking-[0.04em]' : ''
          }`}
        >
          {t.asPerProgramme}
        </p>
      </m.div>
    </section>
  );
}
