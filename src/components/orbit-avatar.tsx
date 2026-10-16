"import client";

import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type OrbitAvatarProps = {
  images: string[];
  src: string;
  alt: string;
  fallback: string;
  duration?: number;
  className?: string;
};

// Deterministic pseudo-random (0..1)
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
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const total = images.length;

  const items = images.map((url, i) => {
    const angle = (i / total) * Math.PI * 2 + (seeded(i + 1) - 0.5) * 0.35;
    const radius = 33 + seeded(i + 40) * 14;
    const size = 5 + seeded(i + 80) * 4.5;
    const opacity = 0.35 + seeded(i + 120) * 0.65;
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

      {/* Orbiting icons (Only render after client mount to prevent SSR mismatch) */}
      {isMounted && (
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
      )}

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
