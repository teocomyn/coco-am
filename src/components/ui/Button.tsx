import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "cream";
type ButtonSize = "default" | "sm";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  href?: string;
  arrow?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-cocoam-red bg-cocoam-red text-cocoam-cream shadow-md shadow-cocoam-red/20 hover:-translate-y-0.5 hover:border-[#8a151b] hover:bg-[#8a151b] hover:shadow-lg hover:shadow-cocoam-red/30 active:translate-y-0 active:shadow-md",
  outline:
    "border-cocoam-red bg-transparent text-cocoam-red shadow-sm shadow-cocoam-red/5 hover:-translate-y-0.5 hover:bg-cocoam-red hover:text-cocoam-cream hover:shadow-md hover:shadow-cocoam-red/20 active:translate-y-0",
  cream:
    "border-cocoam-cream bg-cocoam-cream text-cocoam-red shadow-md shadow-cocoam-dark/10 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:shadow-lg active:translate-y-0",
};

const sizes: Record<ButtonSize, string> = {
  default: "min-h-12 px-7 py-3.5 text-sm font-semibold tracking-wide",
  sm: "min-h-10 px-4 py-2.5 text-xs font-semibold tracking-wide",
};

function ButtonArrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="currentColor"
      className="ml-2 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.638L11.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l3.158-2.96H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "default",
  children,
  className = "",
  href,
  arrow,
  type,
  ...props
}: ButtonProps) {
  const showArrow = arrow ?? (type !== "submit" && (variant === "primary" || (variant === "cream" && Boolean(href))));
  const classes = `group inline-flex cursor-pointer items-center justify-center rounded-sm border transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoam-red disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ButtonArrow />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} {...props}>
      {content}
    </button>
  );
}
