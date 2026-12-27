import { VolumeX } from 'lucide-react';
import { WEDDING_CONFIG, type Language } from '../config/wedding';

interface AudioToggleProps {
  playing: boolean;
  language: Language;
  onToggle: () => void;
}

export function AudioToggle({ playing, language, onToggle }: AudioToggleProps) {
  if (!WEDDING_CONFIG.audio.enabled) return null;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? 'Mute music' : `Play ${WEDDING_CONFIG.audio.label[language]}`}
      className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-champagne/45 bg-emerald-obsidian/90 text-gold-soft shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur-sm transition hover:border-gold-champagne active:scale-95"
    >
      {playing && (
        <span
          className="animate-glow-ring pointer-events-none absolute -inset-1 rounded-full border border-gold-champagne/50"
          aria-hidden="true"
        />
      )}

      {playing ? (
        <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
          <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-gold-soft" style={{ animationDelay: '0s' }} />
          <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-gold-champagne" style={{ animationDelay: '0.2s' }} />
          <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-gold-pale" style={{ animationDelay: '0.4s' }} />
        </span>
      ) : (
        <VolumeX className="h-4 w-4 text-gold-champagne/85" aria-hidden="true" />
      )}
    </button>
  );
}
