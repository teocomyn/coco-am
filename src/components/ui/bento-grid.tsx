import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 105,
      damping: 14,
    },
  },
};

export interface BentoGridShowcaseProps {
  integrations: ReactNode;
  featureTags: ReactNode;
  mainFeature: ReactNode;
  secondaryFeature: ReactNode;
  statistic: ReactNode;
  journey: ReactNode;
  className?: string;
}

export function BentoGridShowcase({
  integrations,
  featureTags,
  mainFeature,
  secondaryFeature,
  statistic,
  journey,
  className,
}: BentoGridShowcaseProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "grid w-full grid-cols-1 gap-4 auto-rows-[minmax(200px,auto)] md:grid-cols-3 md:grid-rows-3 md:gap-5",
        className,
      )}
    >
      <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1">
        {integrations}
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-3 md:col-start-2">
        {mainFeature}
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1 md:col-start-3">
        {featureTags}
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1 md:col-start-1 md:row-start-2">
        {secondaryFeature}
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-2 md:col-start-3 md:row-start-2">
        {statistic}
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-1 md:row-span-1 md:col-start-1 md:row-start-3">
        {journey}
      </motion.div>
    </motion.div>
  );
}

export default BentoGridShowcase;
