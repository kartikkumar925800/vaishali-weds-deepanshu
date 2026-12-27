import { useState } from 'react';
import { m } from 'framer-motion';
import { Check } from 'lucide-react';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { CopySealIcon, GoogleMapsPinIcon, OrnamentalDivider } from './RoyalArt';

interface VenueSectionProps {
  language: Language;
}

export function VenueSection({ language }: VenueSectionProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  const handleCopyAddress = async () => {
    const fullAddress = `${WEDDING_CONFIG.venue.name.en}, ${WEDDING_CONFIG.venue.address.en}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      showToast(t.copiedToast);
    } catch {
      showToast(t.copyFailedToast);
    }
  };

  return (
    <section className="relative z-10 px-6 py-14 text-center">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-champagne/75">
          {t.venueEyebrow}
        </p>
        <h2
          className={`mt-2 text-[34px] font-semibold leading-tight text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[26px]' : 'font-serif'
          }`}
        >
          {t.venueTitle}
        </h2>
        <OrnamentalDivider animated className="mx-auto mt-3.5 h-4 w-36" />

        <div className="editorial-panel mt-8 rounded-[6px] p-5">
          <div className="relative overflow-hidden rounded-[4px] border border-gold-champagne/30 bg-emerald-obsidian p-6 text-left">
            <svg
              viewBox="0 0 360 150"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
              fill="none"
              aria-hidden="true"
            >
              <path d="M-10 110 C 80 95, 130 45, 220 55 S 330 90, 380 40" stroke="#DFC07A" strokeWidth="1.4" strokeDasharray="5 5" />
              <path d="M0 30 L 360 130" stroke="#1E5245" strokeWidth="6" />
              <path d="M90 0 L 210 150" stroke="#1E5245" strokeWidth="4" />
              <path d="M270 0 L 240 150" stroke="#1E5245" strokeWidth="3" />
              <circle cx="190" cy="60" r="34" stroke="#DFC07A" strokeWidth="0.7" opacity="0.4" />
              <circle cx="190" cy="60" r="56" stroke="#DFC07A" strokeWidth="0.5" opacity="0.22" />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-champagne/85">
                  Sector-74 · Noida
                </p>
                <p
                  className={`mt-2 text-[26px] font-semibold leading-tight text-ivory-pearl ${
                    isHindi ? 'font-lang-hi text-[21px]' : 'font-serif'
                  }`}
                >
                  {WEDDING_CONFIG.venue.name[language]}
                </p>
                <p className={`mt-1.5 text-[13.5px] leading-relaxed text-ivory-muted ${isHindi ? 'font-lang-hi' : ''}`}>
                  {WEDDING_CONFIG.venue.address[language]}
                </p>
              </div>
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ivory-pearl p-2.5 shadow-gold-strong">
                <GoogleMapsPinIcon className="h-8 w-6" />
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5">
            <a
              href={WEDDING_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-foil-button inline-flex w-full items-center justify-center gap-2.5 rounded-full px-5 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ivory-pearl/95 shadow-sm">
                <GoogleMapsPinIcon className="h-4 w-3" />
              </span>
              <span>{t.getDirections}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-gold-champagne/40 bg-emerald-obsidian/70 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ivory-pearl transition hover:border-gold-champagne"
            >
              {toast === t.copiedToast ? (
                <Check className="h-4 w-4 text-gold-soft" aria-hidden="true" />
              ) : (
                <CopySealIcon className="h-4 w-4" />
              )}
              <span>{t.copyAddress}</span>
            </button>
          </div>
        </div>

        {toast && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold-champagne/50 bg-emerald-obsidian px-4 py-1.5 text-[12px] font-medium text-gold-soft shadow-gold">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}
      </m.div>
    </section>
  );
}
