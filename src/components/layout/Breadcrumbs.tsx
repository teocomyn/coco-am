import { Link } from "react-router-dom";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: readonly BreadcrumbItem[];
  className?: string;
  variant?: "light" | "dark";
};

const variantStyles = {
  light: {
    link: "text-cocoam-dark/60 hover:text-cocoam-red focus-visible:outline-cocoam-red",
    current: "text-cocoam-dark",
    separator: "text-cocoam-dark/30",
  },
  dark: {
    link: "text-white/80 hover:text-white focus-visible:outline-white",
    current: "text-white",
    separator: "text-white/50",
  },
};

export function Breadcrumbs({ items, className = "", variant = "light" }: BreadcrumbsProps) {
  const styles = variantStyles[variant];

  return (
    <nav aria-label="Fil d'Ariane" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <span className={styles.separator} aria-hidden="true">
                  /
                </span>
              )}
              {item.href && !isLast ? (
                <Link
                  to={item.href}
                  className={`font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${styles.link}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={isLast ? `font-semibold ${styles.current}` : `font-medium ${styles.link}`}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
