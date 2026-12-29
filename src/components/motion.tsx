"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

/** Encaixe mecânico: percurso firme e parada seca, sem quicar. */
export const EASE = [0.45, 0, 0.05, 1] as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: EASE }}>{children}</MotionConfig>;
}

type Line = { text: string; className?: string };

/** Título revelado por máscara, palavra por palavra. `load` anima na abertura. */
export function MaskTitle({ as = "h2", lines, className = "", load = false }: { as?: "h1" | "h2"; lines: Line[]; className?: string; load?: boolean }) {
  const Tag = motion[as];
  const trigger = load ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <Tag className={`display ${className}`} initial="hide" {...trigger} variants={{ show: { transition: { staggerChildren: load ? 0.045 : 0.07 } } }}>
      {lines.map((line, i) => (
        <span key={i} className={`block ${line.className ?? ""}`}>
          {line.text.split(" ").map((word, j, all) => (
            <span key={j}>
              <span className="-mb-[0.2em] -mt-[0.1em] inline-block overflow-hidden pb-[0.2em] pr-[0.05em] pt-[0.1em] align-top">
                <motion.span data-reveal className="inline-block" variants={{ hide: { y: "130%" }, show: { y: "0%", transition: { duration: 0.75, ease: EASE } } }}>{word}</motion.span>
              </span>
              {j < all.length - 1 || i < lines.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function Rule({ className = "bg-grafite", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div aria-hidden data-reveal className={`h-0.5 w-full origin-left ${className}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
      viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE, delay }} />
  );
}
