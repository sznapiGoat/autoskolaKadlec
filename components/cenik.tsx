"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface PriceRow {
  skupina: string;
  kurz: string;
  ind: string;
  oprav: string;
  pj: string;
  note?: string;
}

const cenik: PriceRow[] = [
  { skupina: "AM", kurz: "—", ind: "—", oprav: "—", pj: "—" },
  { skupina: "A1", kurz: "15 000 Kč", ind: "15 000 Kč", oprav: "2 000 Kč", pj: "1 100 Kč" },
  { skupina: "A2", kurz: "16 000 Kč", ind: "16 000 Kč", oprav: "2 000 Kč", pj: "1 100 Kč" },
  { skupina: "A1/A2", kurz: "8 000 Kč", ind: "8 000 Kč", oprav: "2 000 Kč", pj: "1 100 Kč" },
  { skupina: "A", kurz: "17 000 Kč", ind: "17 000 Kč", oprav: "2 000 Kč", pj: "1 100 Kč" },
  { skupina: "A2/A", kurz: "8 000 Kč", ind: "8 000 Kč", oprav: "2 000 Kč", pj: "1 100 Kč" },
  { skupina: "B", kurz: "26 000 Kč", ind: "31 000 Kč", oprav: "2 700 Kč", pj: "900 Kč" },
  { skupina: "B automat", kurz: "27 000 Kč", ind: "32 000 Kč", oprav: "2 700 Kč", pj: "900 Kč" },
  { skupina: "T", kurz: "19 000 Kč", ind: "21 000 Kč", oprav: "2 700 Kč", pj: "900 Kč" },
  { skupina: "B/T", kurz: "16 000 Kč", ind: "17 000 Kč", oprav: "2 700 Kč", pj: "900 Kč" },
  { skupina: "B/C", kurz: "32 000 Kč", ind: "32 000 Kč", oprav: "3 500 Kč", pj: "1 100 Kč", note: "N" },
  { skupina: "BE", kurz: "12 000 Kč", ind: "12 000 Kč", oprav: "2 700 Kč", pj: "900 Kč" },
  { skupina: "B96", kurz: "6 000 Kč", ind: "6 000 Kč", oprav: "2 700 Kč", pj: "900 Kč" },
  { skupina: "C/E", kurz: "20 000 Kč", ind: "20 000 Kč", oprav: "3 500 Kč", pj: "1 300 Kč", note: "N" },
];

const skupinaGroups = [
  { label: "Motocykly (A)", items: cenik.filter(r => ["AM","A1","A2","A1/A2","A","A2/A"].includes(r.skupina)) },
  { label: "Automobily (B)", items: cenik.filter(r => ["B","B automat"].includes(r.skupina)) },
  { label: "Traktory a kombinace", items: cenik.filter(r => ["T","B/T","B/C"].includes(r.skupina)) },
  { label: "Přívěsy a nákladní", items: cenik.filter(r => ["BE","B96","C/E"].includes(r.skupina)) },
];

function PriceCard({ row }: { row: PriceRow }) {
  return (
    <div className="bg-bg-elevated border border-white/5 rounded-sm p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="font-barlow-condensed font-black text-xl uppercase text-text-primary">
          {row.skupina}
        </span>
        {row.note && (
          <span className="text-[10px] font-semibold bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded-sm font-barlow">
            {row.note}
          </span>
        )}
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-barlow">
        <div>
          <dt className="text-text-dim text-xs uppercase tracking-wide">Kurz</dt>
          <dd className="text-text-primary font-medium mt-0.5">{row.kurz}</dd>
        </div>
        <div>
          <dt className="text-text-dim text-xs uppercase tracking-wide">Ind. výcvik</dt>
          <dd className="text-text-primary font-medium mt-0.5">{row.ind}</dd>
        </div>
        <div>
          <dt className="text-text-dim text-xs uppercase tracking-wide">Opr. zkouška</dt>
          <dd className="text-text-primary font-medium mt-0.5">{row.oprav}</dd>
        </div>
        <div>
          <dt className="text-text-dim text-xs uppercase tracking-wide">1 hod. PJ</dt>
          <dd className="text-text-primary font-medium mt-0.5">{row.pj}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function Cenik() {
  return (
    <section
      id="cenik"
      className="py-20 md:py-28 bg-bg-base"
      aria-labelledby="cenik-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent font-barlow mb-3">
              <span className="w-8 h-px bg-accent" />
              Transparentní ceny
            </span>
            <h2
              id="cenik-heading"
              className="font-barlow-condensed font-black text-4xl sm:text-5xl uppercase leading-none text-text-primary mt-1"
            >
              Ceník kurzů
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/25 px-4 py-2.5 rounded-sm">
            <span className="text-accent text-lg font-bold font-barlow-condensed">−10 %</span>
            <span className="text-sm text-text-muted font-barlow">sleva ve středisku Studená</span>
          </div>
        </motion.div>

        {/* Desktop table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block overflow-x-auto rounded-sm border border-white/5"
        >
          <table className="w-full text-sm font-barlow" role="table">
            <thead>
              <tr className="bg-bg-elevated border-b border-white/8">
                <th className="text-left px-5 py-4 font-semibold text-text-muted uppercase tracking-wider text-xs">
                  Skupina
                </th>
                <th className="text-right px-5 py-4 font-semibold text-text-muted uppercase tracking-wider text-xs">
                  Kurz
                </th>
                <th className="text-right px-5 py-4 font-semibold text-text-muted uppercase tracking-wider text-xs">
                  Ind. výcvik
                </th>
                <th className="text-right px-5 py-4 font-semibold text-text-muted uppercase tracking-wider text-xs">
                  Opr. zkouška
                </th>
                <th className="text-right px-5 py-4 font-semibold text-text-muted uppercase tracking-wider text-xs">
                  1 hod. PJ
                </th>
              </tr>
            </thead>
            <tbody>
              {cenik.map((row, i) => (
                <tr
                  key={row.skupina}
                  className={`border-b border-white/4 transition-colors hover:bg-bg-surface ${
                    i % 2 === 0 ? "bg-bg-base" : "bg-bg-surface/40"
                  }`}
                >
                  <td className="px-5 py-3.5">
                    <span className="font-barlow-condensed font-bold text-base uppercase text-text-primary">
                      {row.skupina}
                    </span>
                    {row.note && (
                      <span className="ml-2 text-[10px] font-semibold bg-accent/10 text-accent border border-accent/20 px-1.5 py-0.5 rounded-sm">
                        {row.note}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right text-text-primary font-medium">{row.kurz}</td>
                  <td className="px-5 py-3.5 text-right text-text-primary font-medium">{row.ind}</td>
                  <td className="px-5 py-3.5 text-right text-text-muted">{row.oprav}</td>
                  <td className="px-5 py-3.5 text-right text-text-muted">{row.pj}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile accordion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden"
        >
          <Accordion multiple className="flex flex-col gap-2">
            {skupinaGroups.map((group) => (
              <AccordionItem
                key={group.label}
                value={group.label}
                className="bg-bg-surface border border-white/5 rounded-sm px-4 data-[state=open]:border-accent/25"
              >
                <AccordionTrigger className="font-barlow-condensed font-bold text-lg uppercase text-text-primary hover:text-accent hover:no-underline">
                  {group.label}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-4">
                    {group.items.map((row) => (
                      <PriceCard key={row.skupina} row={row} />
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Footnotes */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 flex flex-col gap-1.5 text-sm text-text-dim font-barlow border-t border-white/5 pt-5"
        >
          <p>
            <span className="text-text-muted font-medium">Prostoj 1 hod</span> — 300 Kč
          </p>
          <p>
            <span className="text-text-muted font-medium">Převod opakovací zkoušky sk. B</span> — 3 000 Kč
          </p>
          <p className="mt-2 text-text-dim">
            <span className="text-accent font-semibold">N</span> — nástupní kurz (předpokládá předchozí absolvování nižší skupiny)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
