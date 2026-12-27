import type { ReactNode } from 'react';

interface VelvetBackdropProps {
  children: ReactNode;
}

const EDGE_PETALS = [
  { left: '3%', size: 6, delay: '0s', duration: '15s' },
  { left: '6.5%', size: 5, delay: '4.5s', duration: '19s' },
  { left: '92%', size: 6, delay: '2s', duration: '17s' },
  { left: '95.5%', size: 4, delay: '7s', duration: '20s' },
];

export function VelvetBackdrop({ children }: VelvetBackdropProps) {
  return (
    <div className="desktop-velvet-ambient relative min-h-screen w-full overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {EDGE_PETALS.map((petal, index) => (
          <span
            key={index}
            className="animate-edge-petal absolute -top-6 rounded-full bg-gold-champagne/40"
            style={{
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.45}px`,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex min-h-screen w-full justify-center md:px-6 md:py-6">
        <div className="velvet-surface velvet-grain relative w-full max-w-[440px] overflow-hidden shadow-velvet md:rounded-[28px] md:border md:border-gold-champagne/25">
          {children}
        </div>
      </div>
    </div>
  );
}
