"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

const strediska = [
  {
    nazev: "Středisko Třešť",
    adresa: "nám. Svobody 409/9",
    mesto: "Třešť",
    telefony: ["777 344 577", "777 344 599", "567 224 724"],
    hodiny: "Po–Pá 7:00–17:00",
    note: null,
    hlavni: true,
  },
  {
    nazev: "Středisko Telč",
    adresa: "U Horní brány 10",
    mesto: "Telč",
    telefony: ["777 344 577", "777 344 599"],
    hodiny: null,
    note: null,
    hlavni: false,
  },
  {
    nazev: "Středisko Studená",
    adresa: "Družstevní 1111",
    mesto: "Studená",
    telefony: ["721 087 497"],
    hodiny: null,
    note: "Sleva 10 % ze všech kurzů",
    hlavni: false,
  },
];

export default function Kontakt() {
  return (
    <>
      <section
        id="kontakt"
        className="py-20 md:py-28 bg-bg-surface"
        aria-labelledby="kontakt-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent font-barlow mb-3">
              <span className="w-8 h-px bg-accent" />
              Tři střediska na Vysočině
            </span>
            <h2
              id="kontakt-heading"
              className="font-barlow-condensed font-black text-4xl sm:text-5xl uppercase leading-none text-text-primary mt-1"
            >
              Kontakt a střediska
            </h2>
          </motion.div>

          {/* Střediska grid */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={{ animate: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
          >
            {strediska.map((s) => (
              <motion.div
                key={s.nazev}
                variants={{
                  initial: { opacity: 0, y: 24 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                className={`bg-bg-elevated border rounded-sm p-6 flex flex-col gap-4 ${
                  s.hlavni ? "border-accent/25" : "border-white/5"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-barlow-condensed font-black text-xl uppercase text-text-primary leading-none">
                    {s.nazev}
                  </h3>
                  {s.hlavni && (
                    <span className="text-[10px] font-semibold bg-accent/15 text-accent border border-accent/25 px-2 py-1 rounded-sm font-barlow uppercase tracking-wide flex-shrink-0">
                      Hlavní
                    </span>
                  )}
                  {s.note && (
                    <span className="text-[10px] font-semibold bg-accent/15 text-accent border border-accent/25 px-2 py-1 rounded-sm font-barlow flex-shrink-0">
                      −10 %
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-3 text-sm font-barlow">
                  <div className="flex items-start gap-2.5 text-text-muted">
                    <MapPin size={15} className="flex-shrink-0 mt-0.5 text-text-dim" aria-hidden="true" />
                    <span>
                      {s.adresa}
                      <br />
                      {s.mesto}
                    </span>
                  </div>

                  <div className="flex items-start gap-2.5 text-text-muted">
                    <Phone size={15} className="flex-shrink-0 mt-0.5 text-text-dim" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      {s.telefony.map((tel) => (
                        <a
                          key={tel}
                          href={`tel:+420${tel.replace(/\s/g, "")}`}
                          className="hover:text-accent transition-colors"
                          aria-label={`Volat ${tel}`}
                        >
                          {tel}
                        </a>
                      ))}
                    </div>
                  </div>

                  {s.hodiny && (
                    <div className="flex items-center gap-2.5 text-text-muted">
                      <Clock size={15} className="flex-shrink-0 text-text-dim" aria-hidden="true" />
                      <span>{s.hodiny}</span>
                    </div>
                  )}

                  {s.note && (
                    <p className="text-accent text-xs font-medium mt-1">{s.note}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Email row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-bg-elevated border border-white/5 rounded-sm px-6 py-5"
          >
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-accent flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-text-dim font-barlow uppercase tracking-widest mb-0.5">
                  E-mail
                </p>
                <a
                  href="mailto:autoskola@autoskolakadlec.cz"
                  className="text-text-primary font-medium font-barlow hover:text-accent transition-colors"
                >
                  autoskola@autoskolakadlec.cz
                </a>
              </div>
            </div>
            <a
              href="mailto:autoskola@autoskolakadlec.cz"
              className="inline-flex items-center gap-2 h-10 px-5 bg-accent hover:bg-accent-hover text-bg-base font-bold text-sm uppercase tracking-widest rounded-sm transition-colors duration-150 font-barlow"
            >
              Napsat e-mail
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-base border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            {/* Brand + info */}
            <div className="flex flex-col gap-2">
              <a href="#" className="flex items-baseline gap-0">
                <span className="font-barlow-condensed font-black text-xl uppercase text-text-primary">
                  <span className="text-accent">A</span>utoškola
                </span>
                <span className="font-barlow-condensed font-black text-xl uppercase text-accent ml-1.5">
                  Kadlec
                </span>
              </a>
              <p className="text-xs text-text-dim font-barlow leading-relaxed max-w-xs">
                Autoškola Jan Kadlec · Třešť nám. Svobody 409/9
                <br />
                IČ: 12427802 · DIČ: CZ511217127
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a
                href="https://etesty2.mdcr.cz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-text-dim hover:text-accent transition-colors font-barlow"
              >
                etesty2.mdcr.cz
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a
                href="https://autoskolapohodlne.cz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-text-dim hover:text-accent transition-colors font-barlow"
              >
                autoskolapohodlne.cz
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              <span className="text-xs text-text-dim font-barlow">
                © {new Date().getFullYear()} Autoškola Kadlec
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
