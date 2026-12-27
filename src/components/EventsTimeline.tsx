import { m } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import { TRANSLATIONS } from '../config/translations';
import { buildGoogleCalendarUrl } from '../lib/calendar';
import { CeremonyMotif, KalashIcon, OrnamentalDivider } from './RoyalArt';

interface EventsTimelineProps {
  language: Language;
}

export function EventsTimeline({ language }: EventsTimelineProps) {
  const t = TRANSLATIONS[language];
  const isHindi = language === 'hi';

  const dayGroups: Array<{ key: 'sun17' | 'mon18'; label: string }> = [
    { key: 'sun17', label: t.daySun17 },
    { key: 'mon18', label: t.dayMon18 },
  ];

  return (
    <section className="relative z-10 px-6 py-16">
      <m.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        className="text-center"
      >
        <div className="mb-4 flex items-center justify-center gap-3">
          <KalashIcon className="h-7 w-7 opacity-85" />
          <p className="font-hindi text-[13px] leading-relaxed text-gold-soft/95">
            {t.shloka2Line1}
            <br />
            {t.shloka2Line2}
          </p>
          <KalashIcon className="h-7 w-7 opacity-85" />
        </div>

        <OrnamentalDivider animated className="mx-auto my-5 h-4 w-40" />

        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-champagne/75">
          {t.programmeEyebrow}
        </p>
        <h2
          className={`mt-2 text-[34px] font-semibold leading-tight text-ivory-pearl ${
            isHindi ? 'font-lang-hi text-[26px]' : 'font-serif'
          }`}
        >
          {t.programmeTitle}
        </h2>
      </m.div>

      <div className="mt-12">
        {dayGroups.map((group, groupIndex) => {
          const events = WEDDING_CONFIG.events.filter((event) => event.dayKey === group.key);
          return (
            <div key={group.key}>
              {groupIndex > 0 && (
                <div className="my-12 flex items-center gap-4" aria-hidden="true">
                  <div className="gold-hairline h-px flex-1" />
                  <span className="h-2.5 w-2.5 rotate-45 border border-gold-champagne/75 bg-emerald-velvet" />
                  <div className="gold-hairline h-px flex-1" />
                </div>
              )}

              <div className="mb-7 text-center">
                <h3
                  className={`text-[23px] font-medium tracking-wide text-gold-soft ${
                    isHindi ? 'font-lang-hi text-[20px]' : 'font-serif italic'
                  }`}
                >
                  {group.label}
                </h3>
                <div className="gold-hairline mx-auto mt-2.5 h-px w-32" />
              </div>

              <div className="divide-y divide-gold-champagne/20">
                {events.map((event, idx) => (
                  <m.article
                    key={event.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="py-6 first:pt-2 last:pb-2"
                  >
                    <div className="flex items-start gap-4">
                      <CeremonyMotif kind={event.icon} className="mt-0.5 h-11 w-11 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <h4
                          className={`text-[25px] font-semibold leading-tight text-ivory-pearl ${
                            isHindi ? 'font-lang-hi text-[21px]' : 'font-serif'
                          }`}
                        >
                          {event.title[language]}
                        </h4>
                        <p
                          className={`mt-1 text-[13.5px] font-semibold tabular-nums lining-nums text-gold-champagne ${
                            isHindi ? 'font-lang-hi text-[14px]' : ''
                          }`}
                        >
                          {event.timeDisplay[language]}
                        </p>

                        <p
                          className={`mt-2 inline-flex items-start gap-1.5 text-[13.5px] leading-snug text-ivory-muted ${
                            isHindi ? 'font-lang-hi' : ''
                          }`}
                        >
                          <MapPin
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-champagne/70"
                            aria-hidden="true"
                          />
                          <span>{event.location[language]}</span>
                        </p>

                        {event.dressCode && (
                          <div className="mt-3">
                            <span className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/25 bg-emerald-obsidian/55 px-3 py-1 text-[12px] font-medium text-ivory-cream">
                              <span
                                className="h-2.5 w-2.5 rounded-full border border-ivory-pearl/45"
                                style={{ backgroundColor: event.dressCode.swatch }}
                                aria-hidden="true"
                              />
                              <span>
                                <span className="text-gold-champagne/85">{t.dressCodeLabel}:</span>{' '}
                                {event.dressCode[language]}
                              </span>
                            </span>
                          </div>
                        )}

                        {event.calendar && (
                          <div className="mt-4">
                            <a
                              href={buildGoogleCalendarUrl(event.calendar)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/35 bg-emerald-obsidian/45 px-3.5 py-2 text-[11.5px] font-medium tracking-[0.04em] text-gold-soft transition hover:border-gold-champagne hover:bg-gold-champagne/10"
                            >
                              <span>{t.addToCalendar}</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </m.article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
