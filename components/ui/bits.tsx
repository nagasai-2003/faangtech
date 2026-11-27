"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode, AnchorHTMLAttributes } from "react";
import { gradientFor, initials } from "@/lib/utils";
import { track } from "@/lib/track";

/** Fades content up as it scrolls into view. Content is visible without JS. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.2, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  center,
  aside,
  extra,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  aside?: ReactNode;
  extra?: ReactNode;
}) {
  return (
    <div
      className={`grid gap-5 mb-[clamp(28px,4vw,48px)] ${aside ? "md:grid-cols-[1fr_auto] md:items-end" : ""} ${center ? "text-center justify-items-center" : ""}`}
    >
      <div className={`grid gap-3 ${center ? "justify-items-center" : ""}`}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
        {extra}
      </div>
      {aside}
    </div>
  );
}

/** Photo if there is one, otherwise brand-coloured initials. */
export function Face({ name, photo, className = "", textClass = "text-4xl" }: { name: string; photo?: string; className?: string; textClass?: string }) {
  return (
    <div
      className={`relative grid place-items-center overflow-hidden text-white font-display font-extrabold ${textClass} ${className}`}
      style={{ background: photo ? "#eaeef6" : gradientFor(name) }}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={name} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top" />
      ) : (
        <span aria-hidden>{initials(name)}</span>
      )}
    </div>
  );
}

export function Sample({ show = true, children = "sample data" }: { show?: boolean; children?: ReactNode }) {
  return show ? <span className="sample">{children}</span> : null;
}

/** Link that also records a marketing event. */
export function TrackedLink({ event, params, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { event: string; params?: Record<string, string> }) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, params);
        rest.onClick?.(e);
      }}
    />
  );
}
