"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { buildMessage, modes, regions, services, whatsappUrl } from "@/lib/site";
import type { Order, RegionId, ServiceId } from "@/lib/site";
import { EASE } from "./motion";

type Ctx = {
  order: Order;
  patch: (p: Partial<Order>) => void;
  open: (p?: Partial<Order>) => void;
};
const OrderCtx = createContext<Ctx | null>(null);

export function useOrder() {
  const v = useContext(OrderCtx);
  if (!v) throw new Error("useOrder precisa estar dentro de OrderProvider");
  return v;
}

/** Foco preso, Esc fecha, rolagem travada e foco devolvido a quem abriu. */
export function useOverlay(ref: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${gap}px`;
    const items = () => [...(ref.current?.querySelectorAll<HTMLElement>("a[href],button,input,textarea") ?? [])]
      .filter((el) => el.offsetParent !== null && !(el instanceof HTMLInputElement && el.type === "radio" && !el.checked));
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      const list = items();
      const first = list[0];
      const last = list[list.length - 1];
      const inside = ref.current?.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      const target = opener?.isConnected && opener.offsetParent !== null ? opener : document.getElementById("menu-toggle");
      target?.focus({ preventScroll: true });
    };
  }, [ref, close]);
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [order, setOrder] = useState<Order>({ service: null, region: "sobradinho", mode: modes[0], device: "", name: "", issue: "" });
  const patch = useCallback((p: Partial<Order>) => setOrder((o) => ({ ...o, ...p })), []);
  const open = useCallback((p?: Partial<Order>) => { if (p) patch(p); setOpen(true); }, [patch]);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ order, patch, open }), [order, patch, open]);
  return <OrderCtx.Provider value={value}>{children}<AnimatePresence>{isOpen && <Panel key="os" close={close} />}</AnimatePresence></OrderCtx.Provider>;
}

function Segments<T extends string>({ legend, name, options, value, onChange }: {
  legend: string; name: string; options: readonly { id: T; label: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className="grid grid-cols-2 rounded-md border-2 border-grafite bg-white p-1">
        {options.map((o) => (
          <label key={o.id} className="relative flex min-h-11 cursor-pointer items-center justify-center rounded px-2 text-center has-focus-visible:outline-3 has-focus-visible:outline-verde">
            <input type="radio" name={name} checked={value === o.id} onChange={() => onChange(o.id)} className="sr-only" />
            {value === o.id && <motion.span layoutId={`seg-${name}`} className="absolute inset-0 rounded bg-azul" transition={{ duration: 0.35, ease: EASE }} />}
            <span className={`relative transition-colors ${value === o.id ? "font-semibold text-white" : ""}`}>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Panel({ close }: { close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const { order, patch } = useOrder();
  const [tried, setTried] = useState(false);
  useOverlay(ref, close);
  const service = services.find((s) => s.id === order.service);
  const region = regions.find((r) => r.id === order.region)!;
  const noDevice = tried && !order.device.trim();
  const noName = tried && !order.name.trim();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!order.device.trim()) { deviceRef.current?.focus(); return; }
    if (!order.name.trim()) { nameRef.current?.focus(); return; }
    window.open(whatsappUrl(region.whatsapp, buildMessage(order)), "_blank", "noopener,noreferrer");
  };

  const rows = [
    ["Aparelho", order.device.trim() || "a informar"],
    ["Atendimento", `${order.mode}, ${region.name}`],
    ["Técnico", region.tech],
    ["Cliente", order.name.trim() || "a informar"],
  ];
  const error = "mt-1.5 text-sm font-semibold text-[#a3180c]";

  return (
    <div className="fixed inset-0 z-50">
      <motion.div className="absolute inset-0 bg-noite/60 backdrop-blur-sm" onClick={close} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="os-titulo" className="absolute inset-y-0 right-0 w-full max-w-lg overflow-y-auto overscroll-contain bg-claro"
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.5, ease: EASE }}>
        <div className="on-dark bg-azul px-5 pb-6 pt-5 text-white sm:px-8">
          <div className="flex items-center justify-between"><h2 id="os-titulo" className="meta">Ordem de serviço</h2><button type="button" onClick={close} className="link min-h-11 px-1 font-semibold">Fechar</button></div>
          <div aria-live="polite">
            <p className="display mt-2 text-4xl font-extrabold sm:text-5xl">{service?.name ?? "Diagnóstico"}</p>
            <p className="mt-1 text-lg text-verde">{service?.price ? `A partir de ${service.price}` : "Sob orçamento"}</p>
            <dl className="meta mt-5 border-t-2 border-dashed border-white/50 pt-4">
              {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[8rem_1fr]"><dt className="text-white/80">{k}</dt><dd className="min-w-0 break-words">{v}</dd></div>)}
            </dl>
          </div>
        </div>
        <form noValidate onSubmit={submit} className="space-y-7 px-5 py-7 sm:px-8">
          <fieldset>
            <legend className="mb-2 font-semibold">O que precisa de conserto?</legend>
            <div className="flex flex-wrap gap-2">
              {[...services, { id: null, name: "Ainda não sei" }].map((s) => (
                <label key={s.id ?? "x"} className={`flex min-h-11 cursor-pointer items-center rounded-md border-2 border-grafite px-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 ${order.service === s.id ? "bg-verde font-semibold" : "bg-white"}`}>
                  <input type="radio" name="servico" className="sr-only" checked={order.service === s.id} onChange={() => patch({ service: s.id as ServiceId | null })} />{s.name}
                </label>
              ))}
            </div>
          </fieldset>
          <Segments legend="Onde você está?" name="regiao" options={regions.map((r) => ({ id: r.id as RegionId, label: r.name }))} value={order.region} onChange={(region) => patch({ region })} />
          <Segments legend="Como prefere ser atendido?" name="modo" options={modes.map((m) => ({ id: m as string, label: m }))} value={order.mode} onChange={(mode) => patch({ mode })} />
          <div>
            <label htmlFor="aparelho" className="mb-2 block font-semibold">Marca e modelo do aparelho</label>
            <input ref={deviceRef} id="aparelho" className="field" value={order.device} aria-invalid={noDevice} aria-describedby={noDevice ? "ap-erro" : undefined} onChange={(e) => patch({ device: e.target.value })} />
            {noDevice && <p id="ap-erro" role="alert" className={error}>Informe o modelo: o valor da peça depende dele.</p>}
          </div>
          <div>
            <label htmlFor="cliente" className="mb-2 block font-semibold">Seu nome</label>
            <input ref={nameRef} id="cliente" autoComplete="name" className="field" value={order.name} aria-invalid={noName} aria-describedby={noName ? "no-erro" : undefined} onChange={(e) => patch({ name: e.target.value })} />
            {noName && <p id="no-erro" role="alert" className={error}>Escreva seu nome para o técnico saber com quem fala.</p>}
          </div>
          <div>
            <label htmlFor="defeito" className="mb-2 block font-semibold">O que está acontecendo? <span className="font-normal text-cinza">(opcional)</span></label>
            <textarea id="defeito" rows={3} maxLength={400} className="field resize-none" value={order.issue} onChange={(e) => patch({ issue: e.target.value })} />
          </div>
          <div>
            <button type="submit" className="cta w-full">Enviar para {region.tech} no WhatsApp</button>
            <p className="mt-3 text-sm text-cinza">O valor final depende do modelo e é combinado antes da visita.</p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export function OrderButton({ children, preset, className = "" }: { children: ReactNode; preset?: Partial<Order>; className?: string }) {
  const { open } = useOrder();
  return <button type="button" onClick={() => open(preset)} className={`cta ${className}`}>{children}</button>;
}
