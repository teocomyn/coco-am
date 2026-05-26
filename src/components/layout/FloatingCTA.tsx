import { CTA_LABEL_SHORT } from "@/data/content";
import { Button } from "../ui/Button";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-cocoam-beige bg-cocoam-cream p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
      <Button href="/contact" className="w-full shadow-lg shadow-cocoam-red/20">
        {CTA_LABEL_SHORT}
      </Button>
    </div>
  );
}
