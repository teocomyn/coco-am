import type { PortfolioShowcaseItem } from "@/data/content";
import { PortfolioCardsSlider } from "@/components/ui/portfolio-cards-slider";

export function PortfolioShowcase({
  title,
  items,
}: {
  title: string;
  items: readonly PortfolioShowcaseItem[];
  dense?: boolean;
}) {
  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-4 border-t border-cocoam-beige pt-6 md:mb-6 md:pt-7">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-cocoam-dark/45">{title}</h3>
        <span className="text-[10px] font-semibold tabular-nums text-cocoam-red">
          {String(items.length).padStart(2, "0")} actif{items.length > 1 ? "s" : ""}
        </span>
      </div>

      <PortfolioCardsSlider items={items} />
    </div>
  );
}

export default PortfolioShowcase;
