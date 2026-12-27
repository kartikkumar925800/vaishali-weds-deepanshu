import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { WEDDING_CONFIG, type Language } from '../config/wedding';
import {
  buildGuestInviteUrl,
  buildWhatsAppShareMessage,
  buildWhatsAppUrl,
  sanitizeGuestName,
} from '../lib/guest';
import { verifyPin } from '../lib/crypto';
import { GaneshaEmblem } from './RoyalArt';

const SESSION_UNLOCK_KEY = 'vd_studio_unlocked';

export function LinkStudio() {
  const expectedPinHash =
    (import.meta.env.VITE_SHARE_PIN_HASH as string | undefined)?.trim() ||
    WEDDING_CONFIG.studio.defaultPinHash;

  const defaultBaseUrl =
    (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? window.location.origin
      : WEDDING_CONFIG.studio.defaultSiteUrl);

  const [unlocked, setUnlocked] = useState<boolean>(
    () => sessionStorage.getItem(SESSION_UNLOCK_KEY) === '1'
  );
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [checkingPin, setCheckingPin] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [lang, setLang] = useState<Language>('en');
  const [baseUrl, setBaseUrl] = useState(defaultBaseUrl);
  const [copiedState, setCopiedState] = useState<'link' | 'message' | null>(null);

  useEffect(() => {
    const robotsMeta = document.createElement('meta');
    robotsMeta.name = 'robots';
    robotsMeta.content = 'noindex, nofollow';
    document.head.appendChild(robotsMeta);
    document.title = 'Invite Link Studio';
    return () => {
      document.head.removeChild(robotsMeta);
    };
  }, []);

  const inviteUrl = useMemo(
    () => buildGuestInviteUrl(baseUrl, guestName, lang),
    [baseUrl, guestName, lang]
  );

  const whatsappMessage = useMemo(
    () => buildWhatsAppShareMessage(guestName, inviteUrl, lang),
    [guestName, inviteUrl, lang]
  );

  const handleUnlock = async (event: FormEvent) => {
    event.preventDefault();
    setCheckingPin(true);
    setPinError('');
    try {
      const ok = await verifyPin(pinInput, expectedPinHash);
      if (ok) {
        sessionStorage.setItem(SESSION_UNLOCK_KEY, '1');
        setUnlocked(true);
      } else {
        setPinError('Incorrect PIN. Please try again.');
      }
    } finally {
      setCheckingPin(false);
    }
  };

  const copyText = async (value: string, kind: 'link' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedState(kind);
      window.setTimeout(() => setCopiedState(null), 2000);
    } catch {
      setCopiedState(null);
    }
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center px-6 py-12 text-center">
        <div className="emerald-glass-card w-full rounded-[24px] p-7">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-champagne/40 bg-emerald-obsidian">
            <Lock className="h-5 w-5 text-gold-champagne" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-serif text-[28px] font-semibold text-ivory-pearl">
            Invite Link Studio
          </h1>
          <p className="mt-1.5 text-[12.5px] text-ivory-muted">
            Enter your family PIN to generate personal WhatsApp invitation links.
          </p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-3">
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(event) => setPinInput(event.target.value)}
              placeholder="Enter PIN"
              autoFocus
              className="w-full rounded-xl border border-gold-champagne/35 bg-emerald-obsidian/80 px-4 py-3 text-center text-[16px] tracking-[0.25em] text-ivory-pearl placeholder:tracking-normal placeholder:text-ivory-muted/50 focus:border-gold-champagne focus:outline-none"
            />
            {pinError && <p className="text-[12px] text-red-300">{pinError}</p>}
            <button
              type="submit"
              disabled={checkingPin}
              className="gold-foil-button w-full rounded-full px-5 py-3 text-[12px] font-bold uppercase tracking-[0.16em] disabled:opacity-60"
            >
              {checkingPin ? 'Checking...' : 'Unlock Studio'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const safePreviewName = sanitizeGuestName(guestName);

  return (
    <div className="min-h-[100dvh] px-5 py-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <GaneshaEmblem className="h-9 w-9" />
          <div>
            <h1 className="font-serif text-[22px] font-semibold leading-none text-ivory-pearl">
              Invite Studio
            </h1>
            <p className="mt-1 inline-flex items-center gap-1 text-[10.5px] uppercase tracking-[0.14em] text-gold-champagne">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              <span>Private Link Builder</span>
            </p>
          </div>
        </div>
        <a
          href="/"
          className="rounded-full border border-gold-champagne/35 px-3 py-1.5 text-[11px] font-semibold text-gold-soft hover:border-gold-champagne"
        >
          View Invite
        </a>
      </div>

      <div className="emerald-glass-card mt-6 space-y-4 rounded-[22px] p-5">
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-champagne">
            Guest / Family Name
          </label>
          <input
            type="text"
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            placeholder="e.g. Sharma Ji & Family"
            className="mt-1.5 w-full rounded-xl border border-gold-champagne/35 bg-emerald-obsidian/80 px-4 py-3 text-[14px] text-ivory-pearl placeholder:text-ivory-muted/50 focus:border-gold-champagne focus:outline-none"
          />
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-champagne">
            Default Language
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {(['en', 'hi'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLang(option)}
                className={`rounded-xl border px-3 py-2.5 text-[12.5px] font-semibold transition ${
                  lang === option
                    ? 'border-gold-champagne bg-gold-champagne text-emerald-velvet'
                    : 'border-gold-champagne/30 bg-emerald-obsidian/65 text-ivory-pearl hover:border-gold-champagne/60'
                }`}
              >
                {option === 'en' ? 'English' : 'हिंदी (Hindi)'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-champagne">
            Site URL
          </label>
          <input
            type="url"
            value={baseUrl}
            onChange={(event) => setBaseUrl(event.target.value)}
            className="mt-1.5 w-full rounded-xl border border-gold-champagne/25 bg-emerald-obsidian/70 px-3.5 py-2.5 text-[12.5px] text-ivory-cream focus:border-gold-champagne focus:outline-none"
          />
        </div>
      </div>

      <div className="emerald-glass-card mt-5 rounded-[22px] p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-champagne">
          Generated Personal Link
        </p>
        <p className="mt-2 break-all rounded-xl border border-gold-champagne/25 bg-emerald-obsidian/80 p-3 text-[12px] text-ivory-cream">
          {inviteUrl}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => copyText(inviteUrl, 'link')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold-champagne/40 bg-emerald-obsidian/70 px-3 py-2.5 text-[11.5px] font-semibold text-ivory-pearl hover:border-gold-champagne"
          >
            {copiedState === 'link' ? (
              <Check className="h-3.5 w-3.5 text-gold-soft" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-gold-champagne" aria-hidden="true" />
            )}
            <span>{copiedState === 'link' ? 'Copied' : 'Copy Link'}</span>
          </button>

          <a
            href={inviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold-champagne/40 bg-emerald-obsidian/70 px-3 py-2.5 text-[11.5px] font-semibold text-ivory-pearl hover:border-gold-champagne"
          >
            <ExternalLink className="h-3.5 w-3.5 text-gold-champagne" aria-hidden="true" />
            <span>Preview</span>
          </a>
        </div>
      </div>

      <div className="emerald-glass-card mt-5 rounded-[22px] p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-champagne">
            WhatsApp Message Preview
          </p>
          {safePreviewName && (
            <span className="text-[10.5px] text-gold-soft">For {safePreviewName}</span>
          )}
        </div>
        <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-gold-champagne/25 bg-emerald-obsidian/80 p-3 font-sans text-[12px] leading-relaxed text-ivory-cream">
          {whatsappMessage}
        </pre>

        <div className="mt-3 grid grid-cols-1 gap-2">
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-foil-button inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[12px] font-bold uppercase tracking-[0.15em]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => copyText(whatsappMessage, 'message')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold-champagne/35 bg-emerald-obsidian/70 px-4 py-2.5 text-[11.5px] font-semibold text-ivory-pearl hover:border-gold-champagne"
          >
            {copiedState === 'message' ? (
              <Check className="h-3.5 w-3.5 text-gold-soft" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-gold-champagne" aria-hidden="true" />
            )}
            <span>{copiedState === 'message' ? 'Message Copied' : 'Copy Message'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
