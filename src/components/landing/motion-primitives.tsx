"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FadeUpSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/**
 * Gentle fade-up reveal on scroll.
 * Automatically disables motion when user prefers-reduced-motion.
 */
export function FadeUpSection({
  children,
  className = "",
  id,
  delay = 0,
}: FadeUpSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
