"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Brain, Folder, GraduationCap, Layers, Search } from "./icons";

const ORBIT = [
  { icon: Folder, label: "Clients", angle: 0 },
  { icon: GraduationCap, label: "SOPs", angle: 90 },
  { icon: Layers, label: "Assets", angle: 180 },
  { icon: Search, label: "Search", angle: 270 },
];

export default function AnimatedBrain() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Scroll-linked motion: the whole rig rotates and drifts as you scroll past.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -40, reduce ? 0 : 40]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 30, reduce ? 0 : -30]);

  return (
    <div ref={ref} className="relative mx-auto grid aspect-square w-full max-w-[420px] place-items-center">
      {/* soft glow */}
      <div className="glow absolute h-3/4 w-3/4 bg-[radial-gradient(circle,rgba(124,58,237,0.5),transparent_70%)]" />

      {/* Outer + middle rings, counter-rotating */}
      <motion.div
        className="absolute inset-0 rounded-full border border-dashed border-[var(--border-strong)]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[14%] rounded-full border border-[rgba(139,92,246,0.25)]"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      />

      {/* Orbit rig carrying the knowledge nodes (scroll + continuous spin) */}
      <motion.div className="absolute inset-0" style={{ rotate: scrollRotate, y: scrollY }}>
        <motion.div
          className="absolute inset-0"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        >
          {ORBIT.map((o) => (
            <div
              key={o.label}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${o.angle}deg) translateY(-190px)` }}
            >
              {/* counter-rotate the chip so text stays upright */}
              <motion.div
                animate={reduce ? undefined : { rotate: -360 }}
                transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
                style={{ transform: `rotate(-${o.angle}deg)` }}
                className="-translate-x-1/2 -translate-y-1/2"
              >
                <div className="glass-strong flex items-center gap-2 rounded-xl px-3 py-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[var(--violet-deep)] to-[var(--indigo)] text-white">
                    <o.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[12.5px] font-semibold">{o.label}</span>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Center brain — slow round rotation + gentle breathing */}
      <motion.div
        className="relative z-10 grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-[var(--violet-deep)] via-[var(--indigo)] to-[var(--pink)] shadow-[0_20px_60px_-12px_rgba(124,58,237,0.8)]"
        animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <Brain className="h-14 w-14 text-white" strokeWidth={1.4} />
        </motion.div>
      </motion.div>
    </div>
  );
}
