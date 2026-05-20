"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const stats = [
  { value: "od 1991", label: "působíme v Třešti" },
  { value: "3", label: "střediska výuky" },
  { value: "A–T", label: "všechny skupiny ŘO" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bg-base pt-16" aria-labelledby="hero-heading">
      {/* Diagonal split background */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-bg-surface hidden md:block"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
        aria-hidden="true"
      />

      {/* Road marking accent lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/3 right-[15%] w-1 h-32 bg-accent/20 rotate-12 hidden md:block" />
        <div className="absolute top-1/2 right-[20%] w-1 h-20 bg-accent/10 rotate-12 hidden md:block" />
        <div className="absolute bottom-1/4 left-8 w-40 h-px bg-accent/10" />
        <div className="absolute bottom-1/3 left-8 w-24 h-px bg-accent/5" />
      </div>

      {/* Large decorative letter */}
      <div
        className="absolute right-[5%] top-1/2 -translate-y-1/2 font-barlow-condensed font-black text-[20rem] leading-none text-white/[0.025] select-none pointer-events-none hidden xl:block"
        aria-hidden="true"
      >
        K
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-2xl py-16 md:py-24">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent font-barlow">
                <span className="w-8 h-px bg-accent" />
                Autoškola v Třešti od roku 1991
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-barlow-condensed font-black text-5xl sm:text-6xl md:text-7xl xl:text-8xl uppercase leading-[0.92] tracking-tight text-text-primary"
            >
              Řidičský{" "}
              <span className="text-accent">průkaz</span>
              <br />
              správně a bez
              <br />
              zbytečných
              <br />
              průtahů.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-text-muted font-barlow max-w-md leading-relaxed"
            >
              Autoškola Jan Kadlec působí v Třešti od roku 1991. Skupiny A, B, C, D, T a profesní průkazy. Tři střediska na Vysočině.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-accent hover:bg-accent-hover text-bg-base font-bold text-sm uppercase tracking-widest rounded-sm transition-colors duration-150 font-barlow group"
              >
                Přihlásit se
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </a>
              <a
                href="#skupiny"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 border border-white/15 hover:border-accent/50 text-text-primary hover:text-accent font-semibold text-sm uppercase tracking-widest rounded-sm transition-all duration-150 font-barlow"
              >
                Zobrazit skupiny
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-6 pt-4 border-t border-white/5 mt-2"
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-0.5">
                  <span className="font-barlow-condensed font-black text-2xl sm:text-3xl uppercase leading-none text-text-primary">
                    {s.value}
                  </span>
                  <span className="text-xs text-text-muted font-barlow uppercase tracking-wide">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#skupiny"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-dim hover:text-accent transition-colors"
        aria-label="Scroll dolů"
      >
        <span className="text-xs font-barlow tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} aria-hidden="true" />
        </motion.div>
      </motion.a>
    </section>
  );
}
