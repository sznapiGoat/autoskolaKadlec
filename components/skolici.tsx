"use client";

import { motion } from "framer-motion";
import { FileCheck, Calendar, Award, ArrowRight } from "lucide-react";

const features = [
  {
    icon: FileCheck,
    title: "Zákonná povinnost",
    desc: "Povinné pro všechny držitele profesního průkazu řidiče (nákladní vozy, autobusy). Bez platného školení nelze legálně řídit.",
  },
  {
    icon: Calendar,
    title: "7 hodin ročně",
    desc: "Pouze teoretická výuka, bez závěrečné zkoušky. 5letý cyklus = 35 hodin celkem. Flexibilní rozvrh výuky.",
  },
  {
    icon: Award,
    title: "Přihlášení předem",
    desc: "Přihlaste se s týdenním předstihem. Potvrdíme termín a připravíme vše potřebné. Akreditace platí od 2. 7. 2008.",
  },
];

export default function Skolici() {
  return (
    <section
      id="skolici"
      className="py-20 md:py-28 bg-bg-surface"
      aria-labelledby="skolici-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: main text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent font-barlow mb-3">
                <span className="w-8 h-px bg-accent" />
                Profesní řidiči
              </span>
              <h2
                id="skolici-heading"
                className="font-barlow-condensed font-black text-4xl sm:text-5xl uppercase leading-none text-text-primary mt-1"
              >
                Akreditované
                <br />
                <span className="text-accent">školící</span> středisko
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-text-muted font-barlow text-base leading-relaxed">
              <p>
                Provozujeme akreditované školící středisko pro pravidelné školení řidičů — držitelů profesního průkazu. Akreditace udělena Ministerstvem dopravy ČR s platností od{" "}
                <strong className="text-text-primary font-semibold">2. 7. 2008</strong>.
              </p>
              <p>
                Zákonné pravidelné školení probíhá v 5letém cyklu v celkové délce 35 hodin — tedy 7 hodin každý rok. Výuka je pouze teoretická, bez závěrečné zkoušky.
              </p>
              <p>
                Školení je povinné pro všechny řidiče z povolání, kteří jsou držiteli průkazu kvalifikace řidiče (CPC). Platí pro skupiny C a D včetně jejich podskupin.
              </p>
            </div>

            <div className="flex flex-col gap-3 bg-bg-elevated border border-white/5 rounded-sm p-5">
              <p className="text-xs font-semibold text-text-dim uppercase tracking-widest font-barlow">
                Akreditace č.
              </p>
              <p className="font-barlow-condensed font-black text-2xl uppercase text-accent leading-none">
                Platná od 2. 7. 2008
              </p>
              <p className="text-sm text-text-muted font-barlow">
                Ministerstvo dopravy ČR, zákon č. 247/2000 Sb.
              </p>
            </div>

            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 bg-accent hover:bg-accent-hover text-bg-base font-bold text-sm uppercase tracking-widest rounded-sm transition-colors duration-150 font-barlow group self-start"
            >
              Přihlásit se na školení
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Right: feature cards */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:pt-16"
          >
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-bg-elevated border border-white/5 rounded-sm p-5 flex gap-4 group hover:border-accent/25 transition-all duration-300"
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-accent/10 border border-accent/20 rounded-sm group-hover:bg-accent/15 transition-colors"
                    aria-hidden="true"
                  >
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-barlow-condensed font-bold text-lg uppercase text-text-primary leading-none">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-text-muted font-barlow leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
