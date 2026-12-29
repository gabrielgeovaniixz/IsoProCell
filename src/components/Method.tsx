"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { method } from "@/lib/site";
import { EASE, MaskTitle, Rule } from "./motion";

export function Method() {
  const [i, setI] = useState(0);
  return (
    <section id="metodo" className="wrap grid gap-x-8 gap-y-12 py-24 lg:grid-cols-12 lg:py-36">
      <div className="lg:col-span-6">
        <div className="lg:sticky lg:top-28">
          <p className="meta mb-6 text-cinza">01 / Como é</p>
          <MaskTitle className="text-[clamp(2.9rem,6vw,6.5rem)]" lines={[{ text: "Quem se desloca", className: "font-black" }, { text: "é a bancada", className: "font-extralight" }]} />
          <div className="sign mt-12 hidden w-fit items-center gap-6 px-9 py-7 lg:flex" aria-hidden>
            <span className="relative block h-16 w-40 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={i} className="display absolute inset-0 text-7xl font-black leading-none" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.25, ease: EASE }}>{method[i].index}</motion.span>
              </AnimatePresence>
            </span>
            <span className="min-w-32 text-xl font-semibold">{method[i].label}</span>
          </div>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        {method.map((m, k) => (
          <motion.article key={m.index} onViewportEnter={() => setI(k)} viewport={{ margin: "-45% 0px -45% 0px" }}>
            <Rule />
            <div className="py-10 lg:min-h-[52vh] lg:py-14">
              <p className="meta text-cinza lg:hidden">{m.index}</p>
              <h3 className="display mt-2 text-4xl font-extrabold lg:text-5xl">{m.title}</h3>
              <p className="mt-6 text-lg leading-relaxed text-cinza"><s className="decoration-2 decoration-[#a3180c]/70">{m.common}</s></p>
              <p className="mt-5 text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{m.here}</p>
            </div>
          </motion.article>
        ))}
        <Rule />
      </div>
    </section>
  );
}
