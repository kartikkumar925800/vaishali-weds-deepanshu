import type { Language } from '../config/wedding';

interface LanguageToggleProps {
  language: Language;
  onToggle: () => void;
}

export function LanguageToggle({ language, onToggle }: LanguageToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center overflow-hidden rounded-full border border-gold-champagne/45 bg-emerald-obsidian/90 p-0.5 text-[11px] font-semibold tracking-[0.02em] shadow-gold transition hover:border-gold-champagne"
      aria-label={language === 'en' ? 'Switch language to Hindi' : 'Switch language to English'}
    >
      <span
        className={`rounded-full px-2.5 py-0.5 transition-colors duration-200 ${
          language === 'en'
            ? 'bg-gold-champagne text-emerald-velvet'
            : 'text-ivory-muted hover:text-ivory-pearl'
        }`}
      >
        English
      </span>
      <span
        className={`rounded-full px-2.5 py-0.5 font-hindi transition-colors duration-200 ${
          language === 'hi'
            ? 'bg-gold-champagne text-emerald-velvet'
            : 'text-ivory-muted hover:text-ivory-pearl'
        }`}
      >
        हिंदी
      </span>
    </button>
  );
}
