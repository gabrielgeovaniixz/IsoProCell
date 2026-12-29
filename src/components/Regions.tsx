"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { regions, site } from "@/lib/site";
import { Seal } from "./Logo";
import { EASE, MaskTitle, Rule } from "./motion";
import { OrderButton } from "./Order";

export function Regions() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const r = regions[i];
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + 1) % regions.length;
    setI(next);
    tabs.current[next]?.focus();
  };
  return (
    <footer id="regioes" className="on-dark overflow-clip bg-noite pt-24 text-white lg:pt-36">
      <div className="wrap">
        <p className="meta mb-6 text-white/80">04 / Regiões</p>
        <MaskTitle className="text-[clamp(2.9rem,7.6vw,8rem)]" lines={[{ text: "Sem loja,", className: "font-extralight" }, { text: "com endereço: o seu", className: "font-black" }]} />
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Regiões atendidas" className="flex border-b-2 border-white/40" onKeyDown={onKey}>
              {regions.map((x, k) => (
                <button key={x.id} ref={(el) => { tabs.current[k] = el; }} id={`tab-${x.id}`} type="button" role="tab" aria-selected={i === k} aria-controls="regiao" tabIndex={i === k ? 0 : -1} onClick={() => setI(k)} className="relative py-4 pr-8 text-xl font-semibold sm:text-2xl">
                  {x.name}
                  {i === k && <motion.span layoutId="tab" className="absolute inset-x-0 -bottom-0.5 mr-8 h-1 bg-verde" transition={{ duration: 0.4, ease: EASE }} />}
                </button>
              ))}
            </div>
            <div id="regiao" role="tabpanel" aria-labelledby={`tab-${r.id}`} className="min-h-[19rem] pt-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22, ease: EASE }}>
                  <p className="text-xl leading-relaxed">{r.tech} atende {r.name} no local ou com busca e entrega.</p>
                  <dl className="meta mt-6 space-y-1">
                    <div className="grid grid-cols-[8rem_1fr]"><dt className="text-white/75">WhatsApp</dt><dd>{r.phone}</dd></div>
                    <div className="grid grid-cols-[8rem_1fr]"><dt className="text-white/75">Coordenadas</dt><dd>{r.coords}</dd></div>
                  </dl>
                  <OrderButton preset={{ region: r.id }} className="mt-8">Abrir chamado em {r.name}</OrderButton>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="lg:col-span-7">
            <svg viewBox="0 0 640 520" className="h-auto w-full" fill="none" role="img" aria-label={`Diagrama: rota do Plano Piloto até ${r.name}, pela BR-020.`}>
              <g stroke="#fff" strokeOpacity=".14">{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${k * 80} 0V520M0 ${k * 65}H640`} />)}</g>
              <path d={regions[1].path} stroke="#fff" strokeOpacity=".35" strokeWidth="14" />
              <motion.path key={r.id} d={r.path} stroke="var(--verde)" strokeWidth="5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} />
              <circle cx="58" cy="477" r="7" fill="#fff" /><text x="78" y="483" fill="#fff" className="font-mono text-[17px]">Plano Piloto</text>
              <g transform="translate(94 338)"><rect width="86" height="32" rx="6" fill="var(--azul)" stroke="#fff" strokeWidth="2" /><text x="43" y="22" textAnchor="middle" fill="#fff" className="font-mono text-[16px]">BR-020</text></g>
              {regions.map((x, k) => (
                <g key={x.id}>
                  {i === k && <motion.circle key={`p${r.id}`} cx={x.x} cy={x.y} stroke="var(--verde)" strokeWidth="2" initial={{ r: 10, opacity: 0 }} animate={{ r: 44, opacity: 0.9 }} transition={{ duration: 0.7, delay: 0.7, ease: EASE }} />}
                  <circle cx={x.x} cy={x.y} r="10" fill={i === k ? "var(--verde)" : "#fff"} />
                  <text x={x.x + (k ? 20 : 26)} y={x.y + (k ? 76 : 50)} textAnchor={k ? "end" : "start"} fill="#fff" className="font-sans text-[24px] font-semibold">{x.name}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
        <div className="mt-16"><Rule className="bg-white/40" /></div>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div><Seal className="-ml-2 w-44" /><p className="mt-5 max-w-[18rem] leading-relaxed text-white/85">Assistência de celular 100% móvel no Distrito Federal.</p></div>
          <div><h2 className="font-semibold">Técnicos</h2><ul className="mt-3 space-y-1">{regions.map((x) => <li key={x.id}><a className="link inline-block py-1" href={`https://wa.me/55${x.whatsapp}`} target="_blank" rel="noopener noreferrer">{x.tech}, {x.phone}</a></li>)}</ul></div>
          <nav aria-label="Rodapé"><h2 className="font-semibold">No site</h2><ul className="mt-3 space-y-1">{[["metodo", "Como é"], ["servicos", "Serviços"], ["tecnicos", "Técnicos"], ["inicio", "Voltar ao topo"]].map(([id, l]) => <li key={id}><a className="link inline-block py-1" href={`#${id}`}>{l}</a></li>)}</ul></nav>
          <div><h2 className="font-semibold">Instagram</h2><a className="link mt-3 inline-block py-1" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.handle}</a></div>
        </div>
        <div className="meta flex flex-col justify-between gap-2 border-t border-white/30 py-6 sm:flex-row"><p>© 2026 IsoProCell</p><p>Arquitetura Digital — Alea Tecnologia</p></div>
      </div>
    </footer>
  );
}
