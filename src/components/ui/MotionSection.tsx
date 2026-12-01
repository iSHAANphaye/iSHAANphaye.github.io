"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Bidirectional fluid section wrapper:
 * Uses scroll-driven subtle settle & smooth first-reveal without ever trapping
 * previously read content at opacity 0 when scrolling back up ("to and fro").
 */
export function MotionSection({ children, className }: MotionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Gentle depth settle when entering from bottom or returning from below
  const y = useTransform(scrollYProgress, [0, 0.14, 0.86, 1], [16, 0, 0, -10]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0.78, 1, 1, 0.85]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
