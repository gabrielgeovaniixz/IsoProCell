"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { regions } from "@/lib/site";
import { EASE, MaskTitle, Rule } from "./motion";
import { OrderButton } from "./Order";

export function Team() {
  const [i, setI] = useState(0);
  const r = regions[i];
  return (
    <section id="tecnicos" className="bg-claro-2 py-24 lg:py-36">
      <div className="wrap">
        <p className="meta mb-6 text-cinza">03 / Técnicos</p>
        <MaskTitle className="max-w-[80rem] text-[clamp(2.9rem,6vw,6.5rem)]" lines={[{ text: "Você sabe quem", className: "font-extralight" }, { text: "vai tocar a campainha", className: "font-black" }]} />
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12">
          <ul className="lg:col-span-7">
            {regions.map((x, k) => (
              <li key={x.id}>
                <Rule delay={k * 0.1} />
                <button type="button" aria-pressed={i === k} onClick={() => setI(k)} onFocus={() => setI(k)} onPointerEnter={(e) => e.pointerType === "mouse" && setI(k)}
                  className="flex w-full flex-wrap items-baseline justify-between gap-x-6 py-6 text-left lg:py-9">
                  <span className={`display text-6xl transition-[translate,color] duration-300 sm:text-8xl lg:text-[8.5rem] ${i === k ? "translate-x-2 font-black" : "font-extralight text-cinza"}`}>{x.tech}</span>
                  <span className="text-xl font-medium">{x.name}</span>
                </button>
              </li>
            ))}
            <li aria-hidden><Rule /></li>
          </ul>
          <div className="sign on-dark relative min-h-[26rem] overflow-hidden lg:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={r.id} className="absolute inset-0 flex flex-col justify-between p-9 sm:p-11" initial={{ y: "18%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-12%", opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}>
                <span aria-hidden className="display text-[12rem] font-black leading-[0.75]">{r.tech[0]}</span>
                <div>
                  <p className="display text-4xl font-extrabold">{r.tech}</p>
                  <p className="mt-2 text-lg">Responsável por {r.name}</p>
                  <p className="meta mt-1">{r.phone}</p>
                  <OrderButton preset={{ region: r.id }} className="mt-6">Chamar {r.tech}</OrderButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
