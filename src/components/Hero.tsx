"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IsoPhone } from "./IsoPhone";
import { MaskTitle } from "./motion";
import { OrderButton } from "./Order";

const points = ["Reparo no local", "Busca e entrega", "Peças com garantia", "Trajeto em tempo real", "Película de brinde na troca de tela", "Sobradinho", "Planaltina"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const open = useTransform(scrollYProgress, [0, 0.8], [0, -120]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  return (
    <section id="inicio" ref={ref} className="overflow-clip">
      <div className="wrap grid items-center gap-8 pb-12 pt-28 lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-12 lg:pb-8 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="meta mb-6 text-cinza">00 / Assistência de celular — Distrito Federal</p>
          <MaskTitle as="h1" load className="text-[clamp(3.4rem,8.6vw,9rem)]"
            lines={[{ text: "A oficina", className: "font-extralight" }, { text: "estaciona na", className: "font-black" }, { text: "sua porta", className: "font-black" }]} />
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
            <p className="mt-8 max-w-[36rem] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">Ficar sem celular custa mais que o conserto. Um carro equipado vai até você em Sobradinho e Planaltina, e o reparo é feito aí mesmo, à sua vista.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"><OrderButton>Abrir chamado</OrderButton><a href="#servicos" className="link py-2 font-semibold">Ver serviços e preços</a></div>
          </motion.div>
        </div>
        <motion.div className="parallax lg:col-span-5" style={{ y }}><IsoPhone intro labels open={open} className="mx-auto w-full max-w-[34rem] lg:max-w-none lg:origin-left lg:scale-110" /></motion.div>
      </div>
      <div className="ticker-box relative z-10 overflow-hidden border-y-2 border-grafite bg-azul py-3.5 text-white">
        <div className="ticker meta font-medium">
          {[0, 1].map((k) => <ul key={k} aria-hidden={k === 1} className="flex shrink-0">{points.map((p) => <li key={p} className="flex items-center whitespace-nowrap pl-8 after:ml-8 after:h-1 after:w-10 after:bg-verde">{p}</li>)}</ul>)}
        </div>
      </div>
    </section>
  );
}
