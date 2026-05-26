interface CocoamSymbolProps {
  variant?: "red" | "cream";
  size?: number;
  className?: string;
}

export function CocoamSymbol({
  variant = "red",
  size = 48,
  className = "",
}: CocoamSymbolProps) {
  const src =
    variant === "red"
      ? "/images/symbol-cocoam-red-transparent.png"
      : "/images/symbol-cocoam-cream-transparent.png";

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

interface LogoProps {
  variant?: "red" | "cream";
  size?: "sm" | "md" | "lg" | "xl" | "nav" | "navCompact" | "navMobile";
  showWordmark?: boolean;
  withBaseline?: boolean;
  className?: string;
}

const heights: Record<NonNullable<LogoProps["size"]>, number> = {
  sm: 28,
  md: 36,
  lg: 52,
  xl: 180,
  nav: 72,
  navCompact: 48,
  navMobile: 52,
};

function logoSrc(variant: "red" | "cream", withBaseline: boolean) {
  if (withBaseline) {
    return variant === "red"
      ? "/images/logo-cocoam-baseline-transparent.png"
      : "/images/logo-cocoam-baseline-cream-transparent.png";
  }
  return variant === "red"
    ? "/images/logo-cocoam-red-transparent.png"
    : "/images/logo-cocoam-cream-transparent.png";
}

export function Logo({
  variant = "red",
  size = "md",
  showWordmark = true,
  withBaseline = false,
  className = "",
}: LogoProps) {
  if (!showWordmark) {
    return <CocoamSymbol variant={variant} size={heights[size]} className={className} />;
  }

  const height = heights[size];

  return (
    <img
      src={logoSrc(variant, withBaseline)}
      alt="COCOAM"
      className={`w-auto object-contain ${className}`}
      style={{ height }}
      loading="eager"
      decoding="async"
    />
  );
}

export function CocoamBullet({ className = "" }: { className?: string }) {
  return <CocoamSymbol size={20} className={`shrink-0 ${className}`} />;
}

export function CocoamWatermark({
  variant = "red",
  className = "",
}: {
  variant?: "red" | "cream";
  className?: string;
}) {
  return (
    <CocoamSymbol
      variant={variant}
      size={200}
      className={`pointer-events-none absolute opacity-[0.06] ${className}`}
    />
  );
}
