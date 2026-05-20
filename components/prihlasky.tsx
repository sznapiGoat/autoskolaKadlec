"use client";

import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

const dokumenty = [
  {
    nazev: "Žádost o přijetí k výuce a výcviku",
    popis: "Přihláška pro nové žáky do kurzů skupin A, B, C, D, T a jejich kombinací.",
    url: "https://www.autoskolakadlec.cz/wp-content/uploads/zadost-o-prijeti-k-vyuce.pdf",
  },
  {
    nazev: "Posudek zdravotní způsobilosti",
    popis: "Formulář pro lékaře. Nutný k zahájení výuky — zajistěte podpis svého praktického lékaře.",
    url: "https://www.autoskolakadlec.cz/wp-content/uploads/posudek-zdravotni-zpusobilosti.pdf",
  },
  {
    nazev: "Žádost o přijetí do kurzu pravidelného školení",
    popis: "Přihláška pro profesní řidiče na pravidelné školení v akreditovaném školícím středisku.",
    url: "https://www.autoskolakadlec.cz/wp-content/uploads/zadost-skoleni.pdf",
  },
];

export default function Prihlasky() {
  return (
    <section
      id="prihlasky"
      className="py-20 md:py-28 bg-bg-base"
      aria-labelledby="prihlasky-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 md:flex md:items-end md:justify-between"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent font-barlow mb-3">
              <span className="w-8 h-px bg-accent" />
              Dokumenty ke stažení
            </span>
            <h2
              id="prihlasky-heading"
              className="font-barlow-condensed font-black text-4xl sm:text-5xl uppercase leading-none text-text-primary mt-1"
            >
              Přihlášky a formuláře
            </h2>
          </div>
          <p className="text-text-muted font-barlow text-sm mt-4 md:mt-0 md:max-w-xs md:text-right">
            Stáhněte, vyplňte a přineste s sebou na první schůzku nebo zašlete e-mailem.
          </p>
        </motion.div>

        {/* Download cards */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {dokumenty.map((dok) => (
            <motion.div
              key={dok.nazev}
              variants={{
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="group bg-bg-surface border border-white/5 rounded-sm p-6 flex flex-col gap-5 hover:border-accent/25 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center bg-accent/10 border border-accent/20 rounded-sm group-hover:bg-accent/15 transition-colors"
                aria-hidden="true"
              >
                <FileDown size={20} className="text-accent" />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="font-barlow-condensed font-bold text-lg uppercase text-text-primary leading-tight">
                  {dok.nazev}
                </h3>
                <p className="text-sm text-text-muted font-barlow leading-relaxed">
                  {dok.popis}
                </p>
              </div>

              {/* Download button */}
              <a
                href={dok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 border border-accent/30 hover:border-accent hover:bg-accent hover:text-bg-base text-accent font-semibold text-xs uppercase tracking-widest rounded-sm transition-all duration-150 font-barlow group/btn"
                aria-label={`Stáhnout PDF: ${dok.nazev}`}
              >
                <FileDown size={14} aria-hidden="true" />
                Stáhnout PDF
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 text-sm text-text-dim font-barlow text-center"
        >
          Dokumenty jsou ve formátu PDF. Ke čtení potřebujete{" "}
          <a
            href="https://get.adobe.com/reader/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent underline underline-offset-2 transition-colors"
          >
            Adobe Acrobat Reader
          </a>{" "}
          nebo jiný PDF prohlížeč.
        </motion.p>
      </div>
    </section>
  );
}
