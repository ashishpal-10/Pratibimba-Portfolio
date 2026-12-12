"use client";
import { ReactNode, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Arrow, Icon } from "./Icons";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Decorative thin circle with light parallax. */
export function Circle({
  className = "",
  speed = 40,
}: {
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y: reduce ? 0 : y }}
      className={`pointer-events-none absolute rounded-t-full border border-white/15 ${className}`}
    />
  );
}

export function RoundArrow({
  href,
  label,
  dir = "right",
  outlined = false,
  size = 44,
  onClick,
}: {
  href?: string;
  label: string;
  dir?: "right" | "left" | "ne";
  outlined?: boolean;
  size?: number;
  onClick?: () => void;
}) {
  const cls = `group inline-flex shrink-0 items-center justify-center rounded-full transition-colors ${outlined ? "border border-white/40 text-white hover:bg-white hover:text-bg" : "bg-hi text-bg"}`;
  const inner = (
    <Arrow
      dir={dir}
      className="transition-transform duration-200 group-hover:translate-x-0.5"
    />
  );
  const style = { width: size, height: size };
  return href ? (
    <a href={href} aria-label={label} className={cls} style={style}>
      {inner}
    </a>
  ) : (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cls}
      style={style}
    >
      {inner}
    </button>
  );
}

/** GitHub circle + white ↗ circle overlapping. */
export function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-bg">
        <Icon name="github" />
      </span>
      <span className="-ml-3 flex h-11 w-11 items-center justify-center rounded-full bg-hi text-bg">
        <Arrow
          dir="ne"
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </a>
  );
}
