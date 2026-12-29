"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import photo from "@/assets/bancada.jpg";
import { MaskTitle } from "./motion";

export function Bench() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0.05, 0.42], ["inset(18% 14% 18% 14% round 14px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  return (
    <section ref={ref} className="relative h-[86svh] min-h-[34rem] text-white lg:h-[110svh]">
      <motion.div className="absolute inset-0 overflow-hidden bg-grafite motion-reduce:![clip-path:none]" style={{ clipPath: clip }}>
        <motion.div className="parallax absolute inset-0" style={{ scale }}><Image src={photo} alt="Celular aberto sobre a bancada, com bateria e placa à mostra e a tela ao lado." fill sizes="100vw" placeholder="blur" className="object-cover" /></motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-12 lg:pb-16">
          <MaskTitle className="text-[clamp(3.4rem,10vw,11rem)]" lines={[{ text: "Aberto", className: "font-extralight" }, { text: "na sua frente", className: "font-black" }]} />
        </div>
      </motion.div>
    </section>
  );
}
