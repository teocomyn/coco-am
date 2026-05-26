import { CTA_LABEL } from "@/data/content";
import { Button } from "../ui/Button";

export function StickyCTA() {
  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40 hidden md:block">
      <Button href="/contact" className="pointer-events-auto shadow-lg shadow-cocoam-red/25">
        {CTA_LABEL}
      </Button>
    </div>
  );
}

export default StickyCTA;
