"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const statCards = [
  {
    value: <Counter target={30} suffix="+" />,
    label: "let zkušeností",
    sub: "na trhu od roku 1991",
  },
  {
    value: "3",
    label: "střediska",
    sub: "Třešť, Telč, Studená",
  },
  {
    value: "A–T",
    label: "všechny skupiny",
    sub: "od AM po T a profesní",
  },
  {
    value: "✓",
    label: "akreditace",
    sub: "škol. středisko od 2008",
  },
];

export default function OAutoskole() {
  return (
    <section
      id="o-autoskole"
      className="py-20 md:py-28 bg-bg-surface"
      aria-labelledby="o-autoskole-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: text */}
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
                Kdo jsme
              </span>
              <h2
                id="o-autoskole-heading"
                className="font-barlow-condensed font-black text-4xl sm:text-5xl uppercase leading-none text-text-primary mt-1"
              >
                Autoškola<br />
                <span className="text-accent">Jan Kadlec</span>
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-text-muted font-barlow text-base leading-relaxed">
              <p>
                Autoškola Jan Kadlec působí v Třešti od roku&nbsp;1991. Za tuto dobu jsme pomohli tisícům žáků získat řidičský průkaz — a to s osobním přístupem, který u velkých autoškol nenajdete.
              </p>
              <p>
                Výuka probíhá podle moderních materiálů. Ke každému žákovi přistupujeme individuálně — nespěcháme a dbáme na to, aby odcházel skutečně připravený.
              </p>
              <p>
                Mimo standardní skupiny provozujeme akreditované školící středisko pro profesní řidiče s platností od 2. 7. 2008.
              </p>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center h-11 px-6 bg-accent hover:bg-accent-hover text-bg-base font-bold text-sm uppercase tracking-widest rounded-sm transition-colors duration-150 font-barlow"
              >
                Kontaktovat nás
              </a>
              <a
                href="#cenik"
                className="text-sm font-semibold text-text-muted hover:text-text-primary underline underline-offset-4 transition-colors font-barlow"
              >
                Zobrazit ceník →
              </a>
            </div>
          </motion.div>

          {/* Right: stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {statCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-bg-elevated border border-white/5 rounded-sm p-6 flex flex-col gap-2"
              >
                <span className="font-barlow-condensed font-black text-4xl leading-none text-accent">
                  {card.value}
                </span>
                <div>
                  <p className="font-barlow-condensed font-bold text-base uppercase text-text-primary leading-none">
                    {card.label}
                  </p>
                  <p className="text-xs text-text-muted font-barlow mt-1">
                    {card.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
