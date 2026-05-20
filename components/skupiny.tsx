"use client";

import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.07 } },
};

const skupiny = [
  {
    pismeno: "A",
    nazev: "Motocykly",
    podskupiny: "AM, A1, A2, A",
    popis: "Mopedy, lehké motocykly i těžké stroje. Progresivní přístup bez nutnosti absolvovat nižší skupiny.",
    vek: "od 16 let (AM)",
    highlight: true,
  },
  {
    pismeno: "B",
    nazev: "Automobily",
    podskupiny: "manuál + automat",
    popis: "Nejžádanější skupina. Výuka na moderních vozech, možnost automatické převodovky. Věk 17 let s doprovodem.",
    vek: "od 17 / 18 let",
    highlight: true,
  },
  {
    pismeno: "C",
    nazev: "Nákladní vozy",
    podskupiny: "C, C1",
    popis: "Nákladní vozidla nad 3,5 t. Podmínkou je platná skupina B. Kombinace B/C za zvýhodněnou cenu.",
    vek: "od 21 let",
    highlight: false,
  },
  {
    pismeno: "D",
    nazev: "Autobusy",
    podskupiny: "D, D1",
    popis: "Řízení autobusů pro přepravu cestujících. Nezbytné pro profesní řidiče MHD a meziměstské linky.",
    vek: "od 24 let",
    highlight: false,
  },
  {
    pismeno: "E",
    nazev: "Přívěsy",
    podskupiny: "BE, C+E, B96",
    popis: "Přívěsy a návěsy k osobním i nákladním vozům. B96 — lehký přívěs do 4 250 kg celkové hmotnosti.",
    vek: "jako základní sk.",
    highlight: false,
  },
  {
    pismeno: "T",
    nazev: "Traktory",
    podskupiny: "T, SS",
    popis: "Zemědělské a lesnické traktory. Oblíbená skupina pro práci v zemědělství a lesnictví na Vysočině.",
    vek: "od 17 let",
    highlight: false,
  },
];

export default function Skupiny() {
  return (
    <section
      id="skupiny"
      className="py-20 md:py-28 bg-bg-base"
      aria-labelledby="skupiny-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent font-barlow mb-3">
            <span className="w-8 h-px bg-accent" />
            Co vás naučíme
          </span>
          <h2
            id="skupiny-heading"
            className="font-barlow-condensed font-black text-4xl sm:text-5xl md:text-6xl uppercase leading-none text-text-primary mt-1"
          >
            Řidičská oprávnění
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          role="list"
          aria-label="Skupiny řidičských oprávnění"
        >
          {skupiny.map((sk) => (
            <motion.article
              key={sk.pismeno}
              variants={fadeUp}
              role="listitem"
              className="group relative bg-bg-surface border border-white/5 rounded-sm p-6 flex flex-col gap-4 hover:border-accent/30 transition-all duration-300 hover:scale-[1.015] hover:bg-bg-elevated cursor-default"
            >
              {/* Large letter */}
              <div className="flex items-start justify-between">
                <span
                  className="font-barlow-condensed font-black text-[4.5rem] leading-none text-accent select-none"
                  aria-hidden="true"
                >
                  {sk.pismeno}
                </span>
                <span className="text-xs font-semibold bg-white/5 border border-white/8 text-text-muted px-2.5 py-1 rounded-sm font-barlow uppercase tracking-wide mt-2">
                  {sk.vek}
                </span>
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2">
                <div>
                  <h3 className="font-barlow-condensed font-bold text-xl uppercase text-text-primary leading-none">
                    {sk.nazev}
                  </h3>
                  <p className="text-xs text-accent font-barlow mt-0.5 font-medium tracking-wide">
                    {sk.podskupiny}
                  </p>
                </div>
                <p className="text-sm text-text-muted font-barlow leading-relaxed">
                  {sk.popis}
                </p>
              </div>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-b-sm scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" aria-hidden="true" />
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 text-sm text-text-dim font-barlow text-center"
        >
          Kombinované kurzy (B/T, B/C, C+E) za zvýhodněné ceny — viz{" "}
          <a href="#cenik" className="text-accent hover:text-accent-hover underline underline-offset-2">
            ceník
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}
