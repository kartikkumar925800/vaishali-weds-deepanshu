import { useId, type SVGProps } from 'react';
import { m } from 'framer-motion';

export function GaneshaEmblem({ className = 'w-12 h-12', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M40 8C42.5 11.5 44.5 14 44.5 16.5C44.5 19 42.5 21 40 21C37.5 21 35.5 19 35.5 16.5C35.5 14 37.5 11.5 40 8Z"
        stroke="#DFC07A"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 23H48L45.5 18H34.5L32 23Z"
        stroke="#DFC07A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="27.5" r="1.4" fill="#ECD59B" />
      <path
        d="M37 29.5C37 31.8 40 33.5 40 33.5C40 33.5 43 31.8 43 29.5"
        stroke="#DFC07A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M27 33C20.5 31 15.5 35.5 16.2 42.5C16.8 48.2 21.8 50.8 27.5 49"
        stroke="#DFC07A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M53 33C59.5 31 64.5 35.5 63.8 42.5C63.2 48.2 58.2 50.8 52.5 49"
        stroke="#DFC07A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M28 33C28 26.8 33.4 23 40 23C46.6 23 52 26.8 52 33C52 40.5 49 45.5 45.8 48.6C43.2 51.2 41.2 55 41.5 59.5C41.8 63.2 44.5 65.5 47.6 64.8C50.2 64.2 51.5 61.8 50.8 59.6C50.2 57.8 48.2 57.6 47.5 59"
        stroke="#DFC07A"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 40.5C35.2 39.5 36.8 39.5 37.8 40.5M42.2 40.5C43.2 39.5 44.8 39.5 46 40.5"
        stroke="#ECD59B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M29.5 49.5C24.5 53.5 22.5 59.8 25.5 65.5C28.8 71.5 35.2 74.5 40 74.5C46.5 74.5 52.8 70.8 55.2 64.2C57.2 58.8 55.2 52.8 50.5 49.2"
        stroke="#DFC07A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 61C34.5 63.5 38 64.8 41.8 64.2"
        stroke="#DFC07A"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M29 76.5C34 79.8 46 79.8 51 76.5"
        stroke="#ECD59B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="40" cy="82" r="1.6" fill="#DFC07A" />
    </svg>
  );
}

export function DiyaGlow({ className = 'w-7 h-7', delay = '0s' }: { className?: string; delay?: string }) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#FFE9A3" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#E6B65A" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#E6B65A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="18" cy="14" r="13" fill={`url(#${gradId})`} className="animate-diya-aura" style={{ animationDelay: delay }} />
      <circle cx="18" cy="4" r="0.9" fill="#FFE8A3" className="animate-diya-ember" style={{ animationDelay: delay }} />
      <path
        d="M18 6C19.8 9.2 21.4 11.4 21.4 13.8C21.4 15.8 19.9 17.4 18 17.4C16.1 17.4 14.6 15.8 14.6 13.8C14.6 11.4 16.2 9.2 18 6Z"
        fill="#FFE69D"
        className="animate-diya"
        style={{ animationDelay: delay }}
      />
      <path
        d="M18 10C18.9 11.6 19.4 12.8 19.4 13.9C19.4 14.8 18.8 15.5 18 15.5C17.2 15.5 16.6 14.8 16.6 13.9C16.6 12.8 17.1 11.6 18 10Z"
        fill="#FFF8DF"
        className="animate-diya"
        style={{ animationDelay: delay }}
      />
      <path
        d="M8.5 19.5H27.5C26.5 24 22.8 26.8 18 26.8C13.2 26.8 9.5 24 8.5 19.5Z"
        fill="#8E6D2F"
        stroke="#ECD59B"
        strokeWidth="1"
      />
      <path d="M10.5 20.5H25.5" stroke="#F5E5BD" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function JharokhaArchFrame({
  compact = false,
  animated = false,
}: {
  compact?: boolean;
  animated?: boolean;
}) {
  const archPath =
    'M28 732V156C46 152 60 138 64 118C88 112 106 96 116 74C144 68 170 50 188 30C198 20 206 16 210 14C214 16 222 20 232 30C250 50 276 68 304 74C314 96 332 112 356 118C360 138 374 152 392 156V732';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 420 760"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="8" y="8" width="404" height="744" stroke="#DFC07A" strokeWidth="1" opacity="0.5" />
        <rect x="14" y="14" width="392" height="732" stroke="#DFC07A" strokeWidth="0.7" opacity="0.32" />

        {animated ? (
          <>
            <path
              d={archPath}
              stroke="#DFC07A"
              strokeWidth="1.3"
              pathLength="1"
              className="animate-draw-arch"
            />
            <path
              d={archPath}
              stroke="#FFF3CF"
              strokeWidth="1.8"
              strokeLinecap="round"
              pathLength="1"
              opacity="0.72"
              className="animate-arch-sheen"
            />
          </>
        ) : (
          <path d={archPath} stroke="#DFC07A" strokeWidth="1.25" opacity="0.78" />
        )}

        <path
          d="M34 726V162C51 157 65 144 70 124C93 118 111 102 121 80C148 74 174 56 192 36C201 26 207 23 210 21C213 23 219 26 228 36C246 56 272 74 299 80C309 102 327 118 350 124C355 144 369 157 386 162V726"
          stroke="#ECD59B"
          strokeWidth="0.7"
          opacity="0.38"
        />

        <path d="M20 736H400" stroke="#DFC07A" strokeWidth="0.9" opacity="0.45" />

        <g stroke="#DFC07A" strokeWidth="0.95" opacity="0.58">
          <path d="M18 38C30 38 38 30 38 18" />
          <path d="M18 28C24 28 28 24 28 18" />
          <path d="M402 38C390 38 382 30 382 18" />
          <path d="M402 28C396 28 392 24 392 18" />
          <path d="M18 722C30 722 38 730 38 742" />
          <path d="M402 722C390 722 382 730 382 742" />
          <circle cx="210" cy="14" r="2.6" fill="#F5E5BD" />
        </g>

        {!compact && (
          <g stroke="#DFC07A" strokeWidth="0.85" opacity="0.45">
            <path d="M36 74L44 82L36 90L28 82L36 74Z" fill="rgba(223,192,122,0.12)" />
            <path d="M384 74L392 82L384 90L376 82L384 74Z" fill="rgba(223,192,122,0.12)" />
          </g>
        )}
      </svg>

      {!compact && (
        <>
          <DiyaGlow className="absolute left-[26%] top-[6.8%] h-7 w-7 opacity-95" delay="0.2s" />
          <DiyaGlow className="absolute right-[26%] top-[6.8%] h-7 w-7 opacity-95" delay="1.1s" />
          <DiyaGlow className="absolute left-[6.8%] top-[20.8%] h-6 w-6 opacity-90" delay="0.7s" />
          <DiyaGlow className="absolute right-[6.8%] top-[20.8%] h-6 w-6 opacity-90" delay="1.7s" />
        </>
      )}
    </div>
  );
}

export function OrnamentalDivider({
  className = 'w-44 h-4',
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  const gradId = useId();
  const content = (
    <svg
      viewBox="0 0 180 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M4 9H72" stroke={`url(#${gradId}-l)`} strokeWidth="1" />
      <path d="M108 9H176" stroke={`url(#${gradId}-r)`} strokeWidth="1" />
      <path
        d="M90 3L95 9L90 15L85 9L90 3Z"
        stroke="#DFC07A"
        strokeWidth="1"
        fill="rgba(223,192,122,0.18)"
      />
      <circle cx="77" cy="9" r="1.5" fill="#DFC07A" />
      <circle cx="103" cy="9" r="1.5" fill="#DFC07A" />
      <defs>
        <linearGradient id={`${gradId}-l`} x1="4" y1="9" x2="72" y2="9" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFC07A" stopOpacity="0" />
          <stop offset="1" stopColor="#DFC07A" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${gradId}-r`} x1="108" y1="9" x2="176" y2="9" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFC07A" stopOpacity="0.85" />
          <stop offset="1" stopColor="#DFC07A" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );

  if (!animated) {
    return <div className={className}>{content}</div>;
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, scaleX: 0.4 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </m.div>
  );
}

export function KalashIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M24 6C26 9.5 29 12 29 15.5C29 18 26.8 19.5 24 19.5C21.2 19.5 19 18 19 15.5C19 12 22 9.5 24 6Z" stroke="#ECD59B" strokeWidth="1.5" />
      <path d="M13 18.5C16.5 16.5 19 17.5 20.5 19.5M35 18.5C31.5 16.5 29 17.5 27.5 19.5" stroke="#DFC07A" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M17 20.5H31L29 24.5H19L17 20.5Z" stroke="#DFC07A" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M19 24.5C14.5 26.5 13 31 15 36C16.5 39.5 20 41.5 24 41.5C28 41.5 31.5 39.5 33 36C35 31 33.5 26.5 29 24.5" stroke="#DFC07A" strokeWidth="1.5" />
      <path d="M17.5 32.5H30.5" stroke="#ECD59B" strokeWidth="1" strokeDasharray="2 2.5" opacity="0.8" />
    </svg>
  );
}

export function CeremonyMotif({
  kind,
  className = 'w-10 h-10',
}: {
  kind: 'haldi' | 'ring' | 'chaak' | 'baraat' | 'dinner' | 'vidai';
  className?: string;
}) {
  switch (kind) {
    case 'haldi':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 10C26.5 14 28 17 28 20C28 22.2 26.2 24 24 24C21.8 24 20 22.2 20 20C20 17 21.5 14 24 10Z" stroke="#ECD59B" strokeWidth="1.4" fill="rgba(236,213,155,0.14)" />
          <path d="M16 17C19 17.5 21 19.8 21 22.5M32 17C29 17.5 27 19.8 27 22.5" stroke="#DFC07A" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M9 26H39C38 33 32 37 24 37C16 37 10 33 9 26Z" stroke="#DFC07A" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M16 37L14 40H34L32 37" stroke="#ECD59B" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="19" cy="28" r="9.5" stroke="#DFC07A" strokeWidth="1.5" />
          <circle cx="29" cy="28" r="9.5" stroke="#ECD59B" strokeWidth="1.5" />
          <path d="M24 9L27.5 13L24 17.5L20.5 13L24 9Z" stroke="#F5E5BD" strokeWidth="1.3" fill="rgba(245,229,189,0.22)" />
          <path d="M18 13H15M33 13H30M24 6V7.5" stroke="#DFC07A" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'chaak':
      return <KalashIcon className={className} />;
    case 'baraat':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 8L24 12" stroke="#ECD59B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 26C10 17 16.5 12 24 12C31.5 12 38 17 40 26H8Z" stroke="#DFC07A" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(223,192,122,0.1)" />
          <path d="M12 26V29M18 26V29M24 26V40M30 26V29M36 26V29" stroke="#ECD59B" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M20 40H28" stroke="#DFC07A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'dinner':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="14" r="2.2" stroke="#ECD59B" strokeWidth="1.4" />
          <path d="M10 31C10 23.2 16.2 17 24 17C31.8 17 38 23.2 38 31H10Z" stroke="#DFC07A" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(223,192,122,0.08)" />
          <path d="M7 34.5H41" stroke="#ECD59B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 37.5H35" stroke="#DFC07A" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'vidai':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M27.5 10.5C21 11.8 16 17.6 16 24.5C16 32.4 22.4 38.8 30.3 38.8C32.5 38.8 34.6 38.3 36.4 37.4C33.8 34.9 32.2 31.3 32.2 27.3C32.2 19.6 30.4 13.7 27.5 10.5Z"
            stroke="#DFC07A"
            strokeWidth="1.5"
            strokeLinejoin="round"
            fill="rgba(223,192,122,0.12)"
          />
          <circle cx="33" cy="15" r="1.4" fill="#F5E5BD" />
          <circle cx="14" cy="14" r="1.1" fill="#ECD59B" />
          <circle cx="38" cy="24" r="1" fill="#ECD59B" />
        </svg>
      );
  }
}

export function CopySealIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="8.5" y="7.5" width="11" height="13" rx="2.2" fill="rgba(223,192,122,0.18)" stroke="#DFC07A" strokeWidth="1.5" />
      <path d="M15.5 5.5C15.5 4.4 14.6 3.5 13.5 3.5H6.5C5.4 3.5 4.5 4.4 4.5 5.5V15C4.5 16.1 5.4 17 6.5 17" stroke="#ECD59B" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M11.5 12H16.5M11.5 15.5H15" stroke="#F5E5BD" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function GoogleMapsPinIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M24 2C15.9 2 8.8 6.4 5 13L15.4 21.7C17.4 18.2 20.5 16 24 16V2Z" fill="#EA4335" />
      <path d="M24 2V16C28.8 16 32.8 19.6 33.4 24.4L44.6 15.1C40.9 7.3 33.1 2 24 2Z" fill="#4285F4" />
      <path d="M5 13C3.1 16.3 2 20.1 2 24.2C2 28.9 3.6 33.2 6.3 36.7L16.3 28.3C15.4 27 14.9 25.4 14.9 23.6C14.9 22.9 15.1 22.3 15.4 21.7L5 13Z" fill="#FBBC04" />
      <path d="M24 32.6C19.8 32.6 16.3 29.8 15.3 25.9L6.3 36.7C11.1 43 18.8 50.8 22.3 59.8C22.6 60.6 23.3 61.1 24 61.1C24.7 61.1 25.4 60.6 25.7 59.8C27.9 54.1 31.6 48.8 35.4 43.9L24 32.6Z" fill="#34A853" />
      <path d="M44.6 15.1L33.4 24.4C33.4 24.6 33.4 24.8 33.4 25C33.4 29.2 30.2 32.6 26.2 32.6H24L35.4 43.9C41.8 36 46 29.8 46 24.2C46 21 45.5 17.9 44.6 15.1Z" fill="#1A73E8" />
      <circle cx="24" cy="24" r="6.5" fill="#FFFFFF" />
    </svg>
  );
}

export function PawEmblem({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14.5" cy="19" r="3.4" stroke="#DFC07A" strokeWidth="1.4" fill="rgba(223,192,122,0.16)" />
      <circle cx="21" cy="13.5" r="3.4" stroke="#DFC07A" strokeWidth="1.4" fill="rgba(223,192,122,0.16)" />
      <circle cx="28" cy="13.5" r="3.4" stroke="#DFC07A" strokeWidth="1.4" fill="rgba(223,192,122,0.16)" />
      <circle cx="34.5" cy="19" r="3.4" stroke="#DFC07A" strokeWidth="1.4" fill="rgba(223,192,122,0.16)" />
      <path
        d="M24 23C19.5 23 15 26.5 15 31.2C15 34.4 17.5 36.5 20.4 36.5C22.2 36.5 23.1 35.6 24 35.6C24.9 35.6 25.8 36.5 27.6 36.5C30.5 36.5 33 34.4 33 31.2C33 26.5 28.5 23 24 23Z"
        stroke="#DFC07A"
        strokeWidth="1.5"
        fill="rgba(223,192,122,0.18)"
      />
    </svg>
  );
}
