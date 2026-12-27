# Vaishali weds Deepanshu — Wedding E-Invitation

Mobile-first Royal Emerald & Champagne Gold wedding e-invitation built with Vite, React, TypeScript, Tailwind CSS, and Framer Motion. Single source of truth: the official Sharma family wedding card.

## Features
- **Personalized Guest Links:** Open `/?to=Sharma+Family` (optional `&lang=hi` for Hindi) for a warm personalized opening seal.
- **Private Link Generator (`/studio`):** PIN-gated helper to generate personal WhatsApp invite links and copy/send pre-formatted English or Hindi messages.
  - Default PIN: `1801` (change by setting `VITE_SHARE_PIN_HASH` to the SHA-256 hex digest of your PIN in Vercel).
  - Note: Client-side PIN keeps casual guests and bots out (`noindex, nofollow` + `robots.txt`); it stores no secrets or backend data.
- **Bilingual (`EN | हिंदी`):** Instant toggle across the entire invitation.
- **Royal Date Reveal:** Arched emerald velvet shutter reveal unveiling `Monday, 18 January 2027` with gentle gold confetti (original, zero scratch-foil copy).
- **Calendar & Navigation:** One-tap Google Calendar / `.ics` downloads and exact Google Maps pin decoded from the official wedding card QR code.
- **WhatsApp Link Preview:** Custom 1200×630 Open Graph card at `/og-preview.png`.
- **Plug-and-Play Audio:** Drop `public/audio/wedding-theme.mp3` and flip `audio.enabled` to `true` in `src/config/wedding.ts`.

## Local Development
```bash
npm install
npm run dev
```

## Build & Typecheck
```bash
npm run typecheck
npm run build
```

## Environment Variables (Vercel)
See `.env.example`:
- `VITE_SITE_URL` — your live Vercel URL (e.g. `https://vaishali-weds-deepanshu.vercel.app`)
- `VITE_SHARE_PIN_HASH` — SHA-256 hex digest of your custom `/studio` PIN (`echo -n "YOUR_PIN" | sha256sum`)

---
Built by Kartik Kumar · https://kartikkumar.dev · contact@kartikkumar.dev
