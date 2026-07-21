"use client";

import Image from "next/image";
import { useId } from "react";
import { product, type Colorway } from "@/config/product";

/** Linear mix of a hex color toward a target hex, t in [0, 1]. */
function mix(hex: string, target: string, t: number): string {
  const a = hex.replace("#", "");
  const b = target.replace("#", "");
  const ch = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  const lerp = (x: number, y: number) =>
    Math.round(x + (y - x) * t)
      .toString(16)
      .padStart(2, "0");
  return `#${lerp(ch(a, 0), ch(b, 0))}${lerp(ch(a, 2), ch(b, 2))}${lerp(ch(a, 4), ch(b, 4))}`;
}

function EarbudRender({ colorway }: { colorway: Colorway }) {
  const id = useId();
  const { body, glow } = colorway;
  const hi = mix(body, "#ffffff", 0.42);
  const lo = mix(body, "#000000", 0.35);
  const band = mix(body, "#ffffff", 0.26);
  const face = mix(body, "#ffffff", 0.09);

  return (
    <svg
      viewBox="0 0 420 420"
      className="h-full w-full"
      role="img"
      aria-label={`${product.name} in ${colorway.name}`}
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="35%" cy="28%" r="90%">
          <stop offset="0%" stopColor={hi} />
          <stop offset="45%" stopColor={body} />
          <stop offset="100%" stopColor={lo} />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="55%" stopColor={glow} stopOpacity="0" />
          <stop offset="100%" stopColor={glow} stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id={`${id}-spec`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-face`} cx="32%" cy="26%" r="80%">
          <stop offset="0%" stopColor={face} stopOpacity="0.6" />
          <stop offset="70%" stopColor={face} stopOpacity="0.15" />
          <stop offset="100%" stopColor={face} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* rear earbud */}
      <g transform="translate(290 185) rotate(16) scale(0.7)" opacity="0.45">
        <ellipse rx="92" ry="118" fill={`url(#${id}-body)`} />
      </g>

      {/* front earbud */}
      <g transform="translate(180 218) rotate(-16)">
        <ellipse rx="92" ry="118" fill={`url(#${id}-body)`} />
        <path
          d="M -58 -88 A 96 96 0 0 1 60 -86"
          fill="none"
          stroke={band}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <ellipse cx="-13" cy="-8" rx="62" ry="84" fill={`url(#${id}-face)`} />
        <ellipse
          rx="90"
          ry="116"
          fill="none"
          stroke={`url(#${id}-rim)`}
          strokeWidth="4"
          filter={`url(#${id}-soft)`}
          opacity="0.7"
        />
        <ellipse
          cx="-36"
          cy="-62"
          rx="32"
          ry="16"
          fill={`url(#${id}-spec)`}
          transform="rotate(-20 -36 -62)"
        />
      </g>

      <ellipse cx="205" cy="386" rx="118" ry="14" fill="#000000" opacity="0.5" />
    </svg>
  );
}

const FEATHER_MASK =
  "radial-gradient(closest-side, black 58%, transparent 99%)";

/**
 * The product image used across the site. Renders the finish's product photo
 * (`colorway.image`, falling back to the global `heroImage`), feathered into
 * the page background; without either it draws the built-in vector render.
 */
export function ProductVisual({
  colorway,
  className,
}: {
  colorway: Colorway;
  className?: string;
}) {
  const photo = colorway.image ?? product.heroImage;

  return (
    <div className={className} aria-hidden={photo ? undefined : true}>
      <div
        className="absolute inset-0 -z-10 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(closest-side, ${colorway.glow}26, transparent)`,
        }}
      />
      {photo ? (
        <Image
          src={photo}
          alt={`${product.name} in ${colorway.name}`}
          fill
          sizes="(max-width: 768px) 90vw, 1400px"
          className="object-cover"
          style={{ maskImage: FEATHER_MASK, WebkitMaskImage: FEATHER_MASK }}
        />
      ) : (
        <EarbudRender colorway={colorway} />
      )}
    </div>
  );
}
