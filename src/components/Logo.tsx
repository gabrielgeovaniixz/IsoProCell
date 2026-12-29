"use client";

import { motion, useScroll, useTransform } from "framer-motion";

const TEETH = Array.from({ length: 8 }, (_, k) => k * 45);

/** Símbolo da marca: engrenagem atrás do celular. A engrenagem gira com a rolagem. */
function Symbol({ hole }: { hole: string }) {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1080]);
  return (
    <>
      <svg x="290" y="205" width="190" height="330" viewBox="290 205 190 330" overflow="hidden">
        <motion.g className="parallax" style={{ rotate }}>
          <circle cx="450" cy="370" r="107" fill="none" stroke="#fff" strokeWidth="38" />
          {TEETH.map((a) => <rect key={a} x="421" y="216" width="58" height="50" rx="7" fill="#fff" transform={`rotate(${a} 450 370)`} />)}
        </motion.g>
      </svg>
      <g transform="translate(495 382) rotate(11)">
        <rect x="-73" y="-120" width="146" height="240" rx="22" fill="#fff" stroke={hole} strokeWidth="9" />
        <rect x="-54" y="-95" width="108" height="166" rx="3" fill={hole} />
        <circle cy="95" r="16" fill={hole} /><rect x="-20" y="-110" width="40" height="6" rx="3" fill={hole} />
      </g>
    </>
  );
}

/** Versão reduzida do selo, sem os textos em arco, para tamanhos pequenos. */
export function Badge({ className, ...pos }: { className?: string; x?: number; y?: number; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 900 900" className={className} stroke="none" aria-hidden {...pos}>
      <circle cx="450" cy="450" r="450" fill="var(--marca)" /><circle cx="450" cy="450" r="405" fill="none" stroke="var(--verde)" strokeWidth="22" />
      <g transform="translate(450 450) scale(1.75) translate(-446 -370)"><Symbol hole="var(--marca)" /></g>
    </svg>
  );
}

export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 900 900" className={className} role="img" aria-label="IsoProCell, manutenções e assistência técnica">
      <defs><path id="selo-topo" d="M108 450a342 342 0 0 1 684 0" /><path id="selo-base" d="M74 450a376 376 0 0 0 752 0" /></defs>
      <circle cx="450" cy="450" r="446" fill="var(--marca)" stroke="var(--celeste)" strokeWidth="7" />
      <path d="M222 178A356 356 0 0 0 172 683M678 178A356 356 0 0 1 728 683" fill="none" stroke="var(--verde)" strokeWidth="6" />
      <Symbol hole="var(--marca)" />
      <g fill="var(--verde)" textAnchor="middle" className="font-display">
        <text x="450" y="632" fontSize="82" fontWeight="700" letterSpacing="2">ISOPROCELL</text>
        <g fontSize="46" fontWeight="600" letterSpacing="7"><text><textPath href="#selo-topo" startOffset="50%">MANUTENÇÕES</textPath></text><text><textPath href="#selo-base" startOffset="50%">ASSISTÊNCIA TÉCNICA</textPath></text></g>
      </g>
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <Badge className="size-9 shrink-0 sm:size-11" />
      <span className={`font-display text-base sm:text-xl font-extrabold tracking-[-0.01em] ${onDark ? "text-verde" : "text-marca"}`}><span aria-hidden className="relative top-px">ISOPROCELL</span><span className="sr-only">IsoProCell</span></span>
    </span>
  );
}
