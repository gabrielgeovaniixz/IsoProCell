"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { EASE } from "./motion";
import { OrderButton, useOverlay } from "./Order";

const links = [["metodo", "Como é"], ["servicos", "Serviços"], ["tecnicos", "Técnicos"], ["regioes", "Regiões"]] as const;

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const close = useCallback(() => setMenu(false), []);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 16));
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["inicio", ...links.map(([id]) => id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${solid ? "border-grafite/30 bg-claro/85 backdrop-blur-md" : "border-transparent"}`}>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#inicio" className="flex items-center gap-4"><Logo /><span className="meta hidden border-l-2 border-verde pl-4 text-cinza xl:block">Assistência móvel, DF</span></a>
        <div className="flex items-center gap-3 lg:gap-6">
          <nav aria-label="Principal" className="hidden lg:flex">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} className="relative px-4 py-2 font-medium">
                {active === id && <motion.span layoutId="nav" className="absolute inset-0 rounded-md bg-claro-2" transition={{ duration: 0.4, ease: EASE }} />}
                <span className="relative z-10">{label}</span>
              </a>
            ))}
          </nav>
          <OrderButton className="!min-h-11 !gap-0 whitespace-nowrap !px-4 !py-1"><span className="hidden sm:inline">Abrir chamado</span><span className="sm:hidden">Chamado</span></OrderButton>
          <button id="menu-toggle" type="button" className="min-h-11 px-2 font-semibold lg:hidden" aria-haspopup="dialog" aria-expanded={menu} onClick={() => setMenu(true)}>Menu</button>
        </div>
      </div>
      <motion.div aria-hidden className="absolute inset-x-0 -bottom-[3px] h-[3px] origin-left bg-azul" style={{ scaleX }} />
      <AnimatePresence>{menu && <MobileMenu close={close} />}</AnimatePresence>
    </header>
  );
}

function MobileMenu({ close }: { close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useOverlay(ref, close);
  return (
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-x-0 top-0 flex h-dvh flex-col overflow-y-auto bg-azul text-white lg:hidden"
      initial={{ y: "-100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.45, ease: EASE }}>
      <div className="wrap flex h-16 shrink-0 items-center justify-between"><Logo onDark /><button type="button" className="min-h-11 px-2 font-semibold" onClick={close}>Fechar</button></div>
      <nav aria-label="Menu" className="wrap flex flex-1 flex-col justify-center">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={close} className="display flex items-center justify-between border-b-2 border-white/40 py-5 text-4xl font-extrabold">{label}<Arrow className="w-8" /></a>)}
      </nav>
      <p className="wrap meta pb-8">Sobradinho e Planaltina, DF</p>
    </motion.div>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 32 24" className={className} fill="none" stroke="currentColor" strokeWidth="4" aria-hidden><path d="M0 12h28M18 2l10 10-10 10" /></svg>;
}
