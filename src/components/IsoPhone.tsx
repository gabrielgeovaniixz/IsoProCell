"use client";

import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";
import type { ReactNode } from "react";
import { iso, plate } from "@/lib/iso";
import type { ServiceId } from "@/lib/site";
import { EASE } from "./motion";

const CHASSIS = plate(0, 0, 150, 310, 24, 11);
const TRAY = plate(7, 7, 136, 296, 18, 0, 11);
const BOARD = plate(16, 18, 118, 64, 7, 5);
const CHIPS = [plate(26, 28, 34, 34, 3, 4, 5), plate(70, 28, 24, 20, 3, 4, 5), plate(100, 30, 24, 40, 3, 4, 5), plate(70, 56, 22, 16, 3, 3, 5)];
const BATTERY = plate(30, 96, 90, 150, 8, 12);
const BATTERY_LABEL = plate(42, 110, 66, 60, 3, 0, 12);
const PORT = plate(48, 266, 54, 24, 6, 8);
const PORT_SLOT = plate(60, 273, 30, 9, 4, 0, 8);
const SCREEN = plate(0, 0, 150, 310, 24, 6);
const DISPLAY = plate(6, 6, 138, 298, 19, 0, 6);
const NOTCH = plate(56, 14, 38, 9, 4.5, 0, 6);
const CRACK = [[96, 6], [88, 60], [112, 92], [70, 128], [92, 178], [48, 214]].map(([x, y]) => iso(x, y, 6).join(" ")).join("L");
const BARS = [70, 104, 138].map((y, i) => plate(26, y, [98, 72, 86][i], 18, 5, 0, 6));

type Part = "chassis" | "placa" | "bateria" | "conector" | "tela";
const REST: Record<Part, number> = { chassis: 0, placa: 52, bateria: 52, conector: 52, tela: 158 };

function lifts(active: ServiceId | null): Record<Part, number> {
  switch (active) {
    case "tela": return { ...REST, placa: 26, bateria: 26, conector: 26, tela: 178 };
    case "bateria": return { ...REST, placa: 22, conector: 22, bateria: 92, tela: 205 };
    case "conector": return { ...REST, placa: 22, bateria: 22, conector: 88, tela: 205 };
    case "limpeza": return { chassis: 0, conector: 44, bateria: 74, placa: 104, tela: 205 };
    case "sistema": return { ...REST, bateria: 22, conector: 22, placa: 74, tela: 188 };
    default: return REST;
  }
}

function Solid({ shape, top, side }: { shape: { top: string; side: string }; top: string; side: string }) {
  return (
    <>
      <path d={shape.side} style={{ fill: side, transition: "fill .4s" }} />
      <path d={shape.top} style={{ fill: top, transition: "fill .4s" }} />
    </>
  );
}

/**
 * Celular em vista explodida. A peça ligada ao serviço ativo sobe e fica verde.
 * `open` (0 a 1) afasta a tela conforme a rolagem.
 */
export function IsoPhone({ active = null, open, labels = false, intro = false, className = "" }: {
  active?: ServiceId | null; open?: MotionValue<number>; labels?: boolean; intro?: boolean; className?: string;
}) {
  const lift = lifts(active);
  const all = active === "limpeza";
  const hot = (part: ServiceId) => active === part || all;
  const layer = (part: Part, children: ReactNode, i: number) => (
    <motion.g initial={intro ? { y: part === "chassis" ? 0 : -8 * i } : false} animate={{ y: -lift[part] }} transition={{ duration: intro ? 0.95 : 0.7, ease: EASE }}>{children}</motion.g>
  );
  const HOT = "var(--verde)";
  const HOT_SIDE = "#2f8a12";
  return (
    <svg viewBox="-300 -200 600 450" className={`h-auto overflow-visible ${className}`} strokeLinejoin="round" stroke="var(--grafite)" strokeWidth="2" role="img"
      aria-label="Celular em vista explodida: carcaça, conector, bateria, placa e tela separados em camadas.">
      {layer("chassis", <><Solid shape={CHASSIS} top="#b8c4dc" side="#7a89a8" /><path d={TRAY.top} fill="#93a2c0" strokeWidth="1.2" /></>, 0)}
      <g strokeWidth="1.2" strokeDasharray="3 5">
        {[[0, 155], [150, 155], [75, 310]].map(([x, y]) => { const [a, b] = iso(x, y, 11); return <path key={`${x}${y}`} d={`M${a} ${b}V${b - 140}`} />; })}
      </g>
      {layer("placa", <><Solid shape={BOARD} top={hot("sistema") ? HOT : "#2f5bc9"} side={hot("sistema") ? HOT_SIDE : "#0d1894"} />{CHIPS.map((c, i) => <g key={i} strokeWidth="1.2"><Solid shape={c} top="#edf1fa" side="#9aa7c4" /></g>)}</>, 2)}
      {layer("bateria", <><Solid shape={BATTERY} top={hot("bateria") ? HOT : "#262b4d"} side={hot("bateria") ? HOT_SIDE : "#0b0d26"} /><path d={BATTERY_LABEL.top} fill="none" stroke={hot("bateria") ? "var(--grafite)" : "#93a2c0"} strokeWidth="1.2" /></>, 2)}
      {layer("conector", <><Solid shape={PORT} top={hot("conector") ? HOT : "#edf1fa"} side={hot("conector") ? HOT_SIDE : "#9aa7c4"} /><path d={PORT_SLOT.top} fill="var(--grafite)" strokeWidth="1" /></>, 2)}
      <motion.g className="parallax" style={open ? { y: open } : undefined}>
        {layer("tela", <>
          <Solid shape={SCREEN} top="#0b0d26" side="#000" />
          <path d={DISPLAY.top} style={{ fill: hot("tela") ? HOT : "#dde7f8", transition: "fill .4s" }} strokeWidth="1.2" />
          <path d={NOTCH.top} fill="var(--grafite)" stroke="none" />
          <motion.path d={`M${CRACK}`} fill="none" initial={false} animate={{ pathLength: active === "tela" || active === null ? 1 : 0, opacity: active === "tela" || active === null ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }} />
          {BARS.map((b, i) => <motion.path key={i} d={b.top} fill="var(--azul)" stroke="none" initial={false} animate={{ opacity: active === "sistema" ? 1 : 0 }} transition={{ duration: 0.3, delay: active === "sistema" ? 0.3 + i * 0.12 : 0 }} />)}
        </>, 3)}
      </motion.g>
      {labels && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65, duration: 0.4 }} strokeWidth="1.5">
          {([["Placa", 97, 17], ["Bateria", 18, 52]] as const).map(([t, x, y]) => (
            <g key={t}><path d={`M${x} ${y}H190`} /><circle cx={x} cy={y} r="3.5" fill="var(--verde)" /><text x="198" y={y + 5} stroke="none" fill="var(--grafite)" className="font-mono text-[16px]">{t}</text></g>
          ))}
          <path d="M-196 116L-232 80H-300" fill="none" /><circle cx="-196" cy="116" r="3.5" fill="var(--verde)" />
          <text x="-300" y="70" stroke="none" fill="var(--grafite)" className="font-mono text-[16px]">Conector</text>
        </motion.g>
      )}
    </svg>
  );
}
