import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type OrbitAvatarProps = {
  /** Icon image URLs (same array you were passing to <IconCloud images={...} />) */
  images: string[];
  /** Avatar image url */
  src: string;
  /** Alt text for avatar */
  alt: string;
  /** Fallback initials */
  fallback: string;
  /** Seconds for one full orbit */
  duration?: number;
  className?: string;
};

// Deterministic pseudo-random (0..1) so server and client render the same layout
function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function OrbitAvatar({
  images,
  src,
  alt,
  fallback,
  duration = 80,
  className,
}: OrbitAvatarProps) {
  const total = images.length;

  const items = images.map((url, i) => {
    // Spread evenly around the circle, with a small jitter so it feels scattered
    const angle = (i / total) * Math.PI * 2 + (seeded(i + 1) - 0.5) * 0.35;
    // Radius as % of container (avatar edge is ~31%, container edge is 50%)
    const radius = 33 + seeded(i + 40) * 14; // 33% – 47%
    const size = 5 + seeded(i + 80) * 4.5; // 5% – 9.5% of container width
    const opacity = 0.35 + seeded(i + 120) * 0.65; // 0.35 – 1 (fake depth)
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    return { url, x, y, size, opacity, key: `${url}-${i}` };
  });

  return (
    <div
      className={cn(
        "relative aspect-square w-[18rem] sm:w-[24rem] md:w-[28rem] max-w-full",
        className,
      )}
    >
      {/* Soft glow behind the avatar */}
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.18)_0%,transparent_70%)] blur-2xl"
      />

      {/* Orbiting icons */}
      <div className="orbit-ring absolute inset-0 z-0" aria-hidden>
        {items.map((item) => (
          <div
            key={item.key}
            className="absolute"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              width: `${item.size}%`,
              aspectRatio: "1 / 1",
              transform: "translate(-50%, -50%)",
              opacity: item.opacity,
            }}
          >
            {/* Counter-rotate so icons always stay upright */}
            <div className="orbit-upright size-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt=""
                loading="lazy"
                draggable={false}
                className="size-full object-contain select-none"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Avatar in the center */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
        <Avatar className="size-[62%] border-0 shadow-[0_0_60px_rgba(0,0,0,0.45)]">
          <AvatarImage alt={alt} src={src} className="object-cover" />
          <AvatarFallback>{fallback}</AvatarFallback>
        </Avatar>
      </div>

      <style>{`
        @keyframes orbit-spin { to { transform: rotate(360deg); } }
        @keyframes orbit-unspin { to { transform: rotate(-360deg); } }
        .orbit-ring { animation: orbit-spin ${duration}s linear infinite; }
        .orbit-upright { animation: orbit-unspin ${duration}s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .orbit-ring, .orbit-upright { animation: none; }
        }
      `}</style>
    </div>
  );
}
