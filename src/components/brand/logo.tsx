import Image from "next/image";

const VARIANTS = [128, 288, 512] as const;

function variantFor(size: number): string {
  const needed = size * 2;
  const width = VARIANTS.find((w) => w >= needed) ?? VARIANTS[VARIANTS.length - 1];
  return `/icon-${width}.webp`;
}

export function Logo({
  size,
  className = "",
  halo = true,
  bezel = false,
  preload = false,
  eager = false,
}: {
  size: number;
  className?: string;
  halo?: boolean;
  bezel?: boolean;
  preload?: boolean;
  eager?: boolean;
}) {
  return (
    <span
      className={`relative inline-block shrink-0 ${bezel ? "logo-luxe-auto" : ""} ${className}`}
      style={{ width: size, height: size }}
    >
      {halo && (
        <>
          <span aria-hidden="true" className="logo-luxe-aura" />
          <span aria-hidden="true" className="logo-luxe-ring" />
        </>
      )}

      {bezel && <Bezel />}

      <span className="relative block h-full w-full overflow-hidden rounded-full">
        <Image
          src={variantFor(size)}
          unoptimized
          alt=""
          fill
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          loading={preload || eager ? "eager" : undefined}
          sizes={`${Math.ceil(size * 2)}px`}
          className="object-cover"
        />
      </span>
    </span>
  );
}

function Bezel() {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="logo-luxe-bezel">
      <defs>
        <linearGradient id="bezel-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3d1" />
          <stop offset="45%" stopColor="#d9b778" />
          <stop offset="100%" stopColor="#8f6a34" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="none" stroke="url(#bezel-gold)" strokeWidth="0.6" opacity="0.7" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="url(#bezel-gold)" strokeWidth="0.4" opacity="0.45" />
      {ticks.map((i) => {
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1="100"
            y1="4.5"
            x2="100"
            y2={major ? 12.5 : 9}
            stroke={major ? "#e6c88a" : "rgba(255,255,255,0.35)"}
            strokeWidth={major ? 1.3 : 0.5}
            strokeLinecap="round"
            transform={`rotate(${i * 6} 100 100)`}
          />
        );
      })}
      <circle cx="100" cy="4" r="2.2" fill="#fff3d1" />
    </svg>
  );
}
