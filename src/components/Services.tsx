"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/site";
import type { ServiceId } from "@/lib/site";
import { IsoPhone } from "./IsoPhone";
import { EASE, MaskTitle, Rule } from "./motion";
import { OrderButton, useOrder } from "./Order";

export function Services() {
  const [open, setOpen] = useState<ServiceId | null>("tela");
  const [shown, setShown] = useState<ServiceId>("tela");
  const { patch } = useOrder();
  const toggle = (id: ServiceId) => {
    if (open === id) { setOpen(null); return; }
    setOpen(id); setShown(id); patch({ service: id });
  };
  return (
    <section id="servicos" className="wrap py-24 lg:py-36">
      <p className="meta mb-6 text-cinza">02 / Serviços</p>
      <MaskTitle className="text-[clamp(2.9rem,7.6vw,8rem)]" lines={[{ text: "Cada defeito", className: "font-black" }, { text: "tem uma camada", className: "font-extralight" }]} />
      <div className="mt-10 grid gap-x-10 lg:mt-20 lg:grid-cols-12">
        <div className="sticky top-16 z-10 -mx-5 border-b-2 border-grafite bg-claro px-5 py-3 lg:static lg:col-span-5 lg:mx-0 lg:border-0 lg:p-0">
          <div className="lg:sticky lg:top-32"><IsoPhone active={shown} className="mx-auto w-52 py-2 lg:w-full lg:py-0" /></div>
        </div>
        <ul className="lg:col-span-7">
          {services.map((s, i) => {
            const on = open === s.id;
            return (
              <li key={s.id}>
                <Rule />
                <h3>
                  <button type="button" id={`h-${s.id}`} aria-expanded={on} aria-controls={`p-${s.id}`} onClick={() => toggle(s.id)} className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-5 text-left sm:grid-cols-[3.5rem_1fr_auto_2.5rem] lg:py-7">
                    <span className="meta hidden text-cinza sm:block">02.{i + 1}</span>
                    <span className={`display text-[2rem] sm:text-5xl lg:text-6xl ${on ? "font-black" : "font-light"}`}>{s.name}</span>
                    <span className="meta hidden sm:block">{s.price ?? "Sob orçamento"}</span>
                    <motion.svg viewBox="0 0 24 24" aria-hidden className="size-9 rounded-md bg-grafite p-2 text-verde" animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.35, ease: EASE }}><path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="3" /></motion.svg>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`p-${s.id}`} role="region" aria-labelledby={`h-${s.id}`} className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}>
                      <div className="pb-9 sm:pl-[4.5rem]">
                        <p className="max-w-[36rem] text-lg leading-relaxed">{s.scope}</p>
                        <p className="mt-4 max-w-[36rem] leading-relaxed"><b>Quando pedir: </b>{s.forWhom}</p>
                        <ul className="mt-4 space-y-1.5">{s.details.map((d) => <li key={d} className="flex items-center gap-3 before:h-1 before:w-5 before:shrink-0 before:bg-azul">{d}</li>)}</ul>
                        <p className="meta mt-5">{s.price ? `A partir de ${s.price}, conforme o modelo` : "Valor definido após o diagnóstico"}</p>
                        <OrderButton preset={{ service: s.id }} className="mt-6">Pedir {s.name.toLowerCase()}</OrderButton>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
          <li aria-hidden><Rule /></li>
        </ul>
      </div>
      <p className="mt-10 max-w-[40rem] text-lg lg:ml-auto lg:w-7/12 lg:max-w-none lg:pl-5">Postou o atendimento nas redes? Sua postagem gera desconto. Pergunte ao técnico como funciona.</p>
    </section>
  );
}
