"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import { route } from "@/lib/site";
import { Badge } from "./Logo";
import { MaskTitle, Rule } from "./motion";

/** Trecho parado em cada placa e trecho de estrada entre elas. */
const INPUT = [0, 0.1, 0.22, 0.32, 0.44, 0.54, 0.66, 0.76, 0.88, 1];
const STOPS = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];

function Van({ pos }: { pos: MotionValue<number> }) {
  const spin = useTransform(pos, (p) => p * 1440);
  const door = useTransform(pos, [2.75, 3, 3.2, 3.5], [0, -74, -74, 0]);
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy="172" r="27" fill="var(--grafite)" />
      <motion.g style={{ rotate: spin }}>
        <circle cx={cx} cy="172" r="14" fill="#b8c4dc" />
        <path d={`M${cx - 13} 172h26M${cx} 159v26`} stroke="var(--grafite)" strokeWidth="3" />
      </motion.g>
    </g>
  );
  return (
    <svg viewBox="0 0 440 202" className="h-auto w-full overflow-visible" aria-hidden stroke="var(--grafite)" strokeWidth="4" strokeLinejoin="round">
      <path d="M12 168V40q0-22 22-22h262q18 0 30 14l44 52 42 14q18 6 18 26v36q0 8-8 8Z" fill="#fff" />
      <path d="M12 124h418v36q0 8-8 8H12Z" fill="var(--azul)" />
      <path d="M302 40h8q8 0 14 7l34 40h-56Z" fill="#a9c8ee" />
      <text x="30" y="84" stroke="none" fill="var(--grafite)" className="font-display text-[21px] font-black">ISOPROCELL</text>
      <rect x="180" y="36" width="104" height="124" rx="6" fill="var(--verde)" />
      <g strokeWidth="3"><path d="M190 112h84" /><path d="M200 112V96h22v16M236 112l8-26h14" fill="none" /><path d="M190 64h84M206 64V50M222 64V54M250 64V48" fill="none" /></g>
      <motion.g style={{ x: door }}><rect x="180" y="36" width="104" height="124" rx="6" fill="#fff" /><path d="M182 124h100v30q0 4-4 4h-92q-4 0-4-4Z" fill="var(--azul)" strokeWidth="0" /><path d="M190 106h14" /><Badge x={201} y={45} width={62} height={62} /></motion.g>
      <path d="M414 126h14" stroke="var(--verde)" strokeWidth="8" />
      {wheel(92)}{wheel(352)}
    </svg>
  );
}

/** Perfil de Brasília em traço: Congresso, Catedral, Torre de TV e Ponte JK. */
function Skyline() {
  const g = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.8, ease: "easeInOut" as const } };
  return (
    <svg viewBox="0 0 2000 220" className="h-full w-auto" fill="none" stroke="var(--celeste)" strokeWidth="2.5" aria-hidden>
      <motion.path {...g} d="M0 218H2000" />
      <motion.path {...g} d="M120 218V186H520V218M180 186q40-46 80 0M380 150q40 70 84 0ZM300 186V40h20v146M328 186V40h20v146M320 110h8" />
      <motion.path {...g} d="M720 218q62-54 48-160M752 218q44-58 28-164M784 218q18-70 8-166M880 218q-62-54-48-160M848 218q-44-58-28-164M816 218q-18-70-8-166M768 58q32-14 64 0M800 48V12M790 24h20" />
      <motion.path {...g} d="M1090 218l34-90h20l34 90M1112 160h44M1126 128l6-116h4l6 116M1120 100h28" />
      <motion.path {...g} d="M1330 190H1950M1350 200q95-240 190 0M1540 200q95-240 190 0M1730 200q95-240 190 0M1400 126V190M1445 84V190M1490 126V190M1590 126V190M1635 84V190M1680 126V190M1780 126V190M1825 84V190M1870 126V190" />
    </svg>
  );
}

function Sign({ i }: { i: number }) {
  const s = route[i];
  return (
    <div className="sign flex w-[min(80vw,38rem)] items-start gap-5 p-7 sm:gap-8 sm:p-10">
      <span className="display text-7xl font-black leading-[0.8] sm:text-[8.5rem]">{i + 1}</span>
      <div><h3 className="display text-3xl font-extrabold sm:text-5xl">{s.name}</h3><p className="mt-3 text-lg leading-snug sm:text-xl">{s.text}</p></div>
    </div>
  );
}

export function Road() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, INPUT, STOPS);
  const parked = useMotionValue(0);
  const pos = useSpring(raw, { stiffness: 140, damping: 32 });
  const world = useTransform(pos, (p) => `${p * -100}vw`);
  const far = useTransform(pos, (p) => `${p * -14}vw`);
  const title = [{ text: "Do defeito à entrega,", className: "font-extralight" }, { text: "cinco paradas", className: "font-black" }];
  return (
    <section ref={ref} aria-label="Etapas do atendimento" className="relative h-[480svh] bg-linear-to-b from-claro to-[#a9c8ee] motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden motion-reduce:hidden">
        <div className="wrap pt-24"><MaskTitle className="text-[clamp(2.4rem,4.6vw,4.75rem)]" lines={title} /></div>
        <motion.div className="absolute bottom-[24svh] left-0 h-[22svh] opacity-45" style={{ x: far }}><Skyline /></motion.div>
        <motion.ol className="absolute bottom-[24svh] left-0 flex" style={{ x: world }}>
          {route.map((s, i) => (
            <li key={s.name} className="flex w-screen shrink-0 items-end justify-center lg:justify-end lg:pr-[9vw]">
              <div className="flex flex-col items-center">
                <Sign i={i} />
                <div aria-hidden className="flex h-[16svh] w-2/3 justify-between lg:h-[13svh]"><span className="w-2.5 bg-cinza" /><span className="w-2.5 bg-cinza" /></div>
              </div>
            </li>
          ))}
        </motion.ol>
        <div className="absolute inset-x-0 bottom-0 h-[24svh] overflow-hidden border-t-4 border-grafite bg-asfalto">
          <motion.div aria-hidden className="absolute left-0 top-[58%] h-2 w-[500vw]" style={{ x: world, backgroundImage: "repeating-linear-gradient(90deg,var(--verde) 0 90px,transparent 90px 160px)" }} />
        </div>
        <div className="absolute bottom-[14svh] left-[5vw] w-[min(58vw,27rem)] lg:left-[7vw] lg:w-[min(34vw,32rem)]"><Van pos={pos} /></div>
      </div>
      <div className="wrap hidden py-24 motion-reduce:block">
        <MaskTitle className="text-[clamp(2.4rem,4.6vw,4.75rem)]" lines={title} />
        {/* Sem animação, o carro fica estacionado na estrada, acima das placas. */}
        <div className="relative mb-12 mt-10 pb-8">
          <div aria-hidden className="absolute inset-x-[calc(50%-50vw)] bottom-0 h-20 border-t-4 border-grafite bg-asfalto"><div className="absolute inset-x-0 bottom-3 h-2" style={{ backgroundImage: "repeating-linear-gradient(90deg,var(--verde) 0 90px,transparent 90px 160px)" }} /></div>
          <div className="relative w-[min(72vw,30rem)]"><Van pos={parked} /></div>
        </div>
        <ol className="grid gap-6 lg:grid-cols-2">{route.map((s, i) => <li key={s.name}><Sign i={i} /></li>)}</ol>
      </div>
      <div className="absolute inset-x-0 bottom-0"><Rule /></div>
    </section>
  );
}
