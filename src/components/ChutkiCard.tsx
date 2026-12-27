import { m } from 'framer-motion';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { PawEmblem } from './RoyalArt';

interface ChutkiCardProps {
  language: Language;
}

export function ChutkiCard({ language }: ChutkiCardProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';

  return (
    <section className="relative z-10 px-6 py-4 text-center">
      <m.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="editorial-inset mx-auto flex max-w-[260px] flex-col items-center px-6 py-6"
      >
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold-champagne">
          {t.chutkiLabel}
        </p>
        <p
          className={`mt-1 text-[16px] italic text-gold-soft ${
            isHindi ? 'font-lang-hi not-italic' : 'font-serif'
          }`}
        >
          {WEDDING_CONFIG.chutki.greeting[language]}
        </p>
        <PawEmblem className="my-2.5 h-10 w-10" />
        <p
          className={`text-[24px] font-semibold text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[19px]' : 'font-serif'
          }`}
        >
          {WEDDING_CONFIG.chutki.name[language]}
        </p>
      </m.div>
    </section>
  );
}
