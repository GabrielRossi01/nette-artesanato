"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { contact, order } from "@/content/site";
import { checkDate, DateField } from "./DateField";
import { Close } from "./icons";
import { useOrder } from "./OrderContext";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

type Step = 1 | 2 | 3 | 4;

const choiceBtn =
  "rounded-2xl border-[1.5px] border-line bg-transparent p-4 text-left font-display text-[16px] font-medium transition-[transform,border-color,background] duration-160 ease-[var(--ease-out),ease,ease] active:scale-[0.97] aria-pressed:border-ink aria-pressed:bg-ink/6";
const choiceSmall = "mt-1 block font-body text-[13px] font-normal text-ink-2";
const choices = "grid grid-cols-2 gap-2.5 max-[480px]:grid-cols-1";
const label = "mt-4 mb-2 block text-[13px] font-semibold tracking-[0.06em] text-ink-2 uppercase";
const field = "w-full rounded-[14px] border-[1.5px] border-line bg-card px-4 py-3.5 text-ink aria-invalid:border-danger";
const errText = "mt-2 mb-0 text-[13px] font-medium text-danger";

/**
 * Pedido em 3 passos + revisão. Sem backend: monta a mensagem e abre o WhatsApp (wa.me) ou o direct (ig.me).
 * Caixa centralizada que entra com escala 0.96 + opacidade (240ms ease-out) e sai mais rápido.
 */
export function OrderDialog() {
  const { open, preset, nonce, closeOrder } = useOrder();
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>(1);
  const [epoca, setEpoca] = useState("");
  const [tipo, setTipo] = useState("");
  const [qtd, setQtd] = useState("");
  const [data, setData] = useState("");
  const [nome, setNome] = useState("");
  const [obs, setObs] = useState("");
  const [msg, setMsg] = useState("");
  // avisos de campo: aparecem ao tentar continuar ou depois de sair do campo
  const [tried, setTried] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const qtyRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [ok, setOk] = useState("");
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);
  // fecha pelo fundo só se o clique começou no fundo (o calendário fechando encolhe a caixa no meio do clique)
  const downOnBackdrop = useRef(false);

  const floral = epoca === order.subscriptionValue;

  // ao abrir: aplica o preset ("Época|Tipo"), volta ao passo 1, trava o scroll e foca o botão de fechar
  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    if (preset) {
      const [e, t = ""] = preset.split("|");
      setEpoca(e);
      setTipo(t);
    }
    setStep(1);
    setOk("");
    setTried(false);
    setTouched({});
    lockScroll();
    const id = window.setTimeout(() => closeBtn.current?.focus(), 50);
    return () => {
      window.clearTimeout(id);
      unlockScroll();
    };
    // nonce: reabrir com o mesmo preset também reinicia
  }, [open, preset, nonce]);

  useEffect(() => {
    if (open) return;
    lastFocus.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeOrder();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeOrder]);

  // validação: quantidade (peças) e nome são obrigatórios; a data é opcional, mas se vier tem de ser válida
  const qtyOk = /^\d+$/.test(qtd) && Number(qtd) >= 1;
  const nameOk = nome.trim().length >= 2;
  const dateState = checkDate(data);
  const dateOk = dateState === "" || dateState === "ok";
  const show = (k: string) => tried || touched[k];
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));
  const qtyErr = !floral && !qtyOk && show("qtd") ? order.errors.qty : undefined;
  const nameErr = !nameOk && show("nome") ? order.errors.name : undefined;
  const dateErr = !dateOk && show("data") ? (dateState === "past" ? order.errors.datePast : order.errors.date) : undefined;

  const buildMsg = () => {
    const n = nome.trim();
    const o = obs.trim();
    return (
      "Oi, Nette! " +
      "Aqui é " + n + ". " +
      (floral ? "Vi o site e tenho interesse na assinatura floral." : "Vi o site e quero fazer uma encomenda.") +
      "\n\n• " +
      (floral ? "Assinatura floral · " + tipo : "Época: " + epoca + "\n• Peça: " + tipo + " (" + Number(qtd) + " un.)") +
      (data ? (floral ? "\n• Começar em: " : "\n• Preciso até: ") + data : "") +
      (o ? "\n• Ideia: " + o : "") +
      "\n\nPode me passar o orçamento e o prazo?"
    );
  };

  const go = (n: Step) => {
    // avançando: confere os campos obrigatórios do passo atual e leva o foco ao primeiro com problema
    if (n > step) {
      if (step === 2 && !floral && !qtyOk) {
        setTried(true);
        qtyRef.current?.focus();
        return;
      }
      if (step === 3 && (!dateOk || !nameOk)) {
        setTried(true);
        if (!dateOk) document.getElementById("fData")?.focus();
        else nameRef.current?.focus();
        return;
      }
    }
    if (n === 4) setMsg(buildMsg());
    setTried(false);
    setStep(n);
  };

  const canNext = step === 1 ? !!epoca : step === 2 ? !!tipo : true;
  const title = step === 2 && floral ? order.subscriptionStep2Title : order.titles[step][0];

  const copy = async (feedback: string) => {
    try {
      await navigator.clipboard.writeText(msg);
      setOk(feedback);
    } catch {
      msgRef.current?.select();
      try {
        document.execCommand("copy");
        setOk(feedback);
      } catch {
        setOk(order.feedback.copyFallback);
      }
    }
  };

  const pickBtn = (value: string, current: string, set: (v: string) => void, text: React.ReactNode, small?: string) => (
    <button key={value} type="button" aria-pressed={current === value} onClick={() => set(value)} className={choiceBtn}>
      {text}
      {small && <small className={choiceSmall}>{small}</small>}
    </button>
  );

  const t = reduce ? { duration: 0 } : undefined;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="ov"
          className="fixed inset-0 z-50 grid place-items-center bg-[rgba(20,18,18,.45)] p-4 backdrop-blur-[6px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: t ?? { duration: 0.2, ease: "easeInOut" } }}
          exit={{ opacity: 0, transition: t ?? { duration: 0.16, ease: "easeInOut" } }}
          onPointerDown={(e) => (downOnBackdrop.current = e.target === e.currentTarget)}
          onClick={(e) => e.target === e.currentTarget && downOnBackdrop.current && closeOrder()}
        >
          <motion.div
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-labelledby="dlgTitle"
            className="max-h-[calc(100dvh-32px)] w-[min(560px,100%)] overflow-auto rounded-[28px] bg-bg p-7 text-ink shadow-[0_30px_80px_rgba(0,0,0,.25)] max-[480px]:p-[22px]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1, transition: t ?? { duration: 0.24, ease: [0.23, 1, 0.32, 1] } }}
            exit={{ opacity: 0, scale: 0.96, transition: t ?? { duration: 0.16, ease: [0.23, 1, 0.32, 1] } }}
          >
            <div className="flex items-center justify-between gap-4">
              <div aria-hidden="true" className="flex gap-1.5">
                {[1, 2, 3, 4].map((k) => (
                  <i key={k} className={`h-1 w-7 rounded-sm transition-[background] duration-200 ${k <= step ? "bg-ink" : "bg-line"}`} />
                ))}
              </div>
              <button
                ref={closeBtn}
                type="button"
                aria-label={order.buttons.close}
                onClick={closeOrder}
                className="grid size-10 place-items-center rounded-full border-[1.5px] border-line bg-transparent transition-transform duration-160 ease-out active:scale-95"
              >
                <Close />
              </button>
            </div>
            <h3 id="dlgTitle" className="mt-[22px] text-[30px]">
              {title}
            </h3>
            <p className="mt-2 mb-0 text-[15px] text-ink-2">{order.titles[step][1]}</p>

            <div key={step} className="mt-[22px] animate-pane-in">
              {step === 1 && (
                <div className={choices}>
                  {order.occasions.map((c) => pickBtn(c.v, epoca, setEpoca, c.v, c.small))}
                </div>
              )}

              {step === 2 && (
                <>
                  {floral ? (
                    <>
                      <div className={choices}>
                        {order.subscriptionVases.map((c) => pickBtn(c.v, tipo, setTipo, "label" in c ? c.label : c.v, c.small))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={choices}>
                        {order.pieces.map((c) => pickBtn(c.v, tipo, setTipo, c.v, "small" in c ? c.small : undefined))}
                      </div>
                      <label htmlFor="fQtd" className={label}>
                        {order.labels.qty}
                      </label>
                      <input
                        ref={qtyRef}
                        id="fQtd"
                        type="text"
                        inputMode="numeric"
                        autoComplete="off"
                        required
                        maxLength={4}
                        placeholder={order.labels.qtyPlaceholder}
                        value={qtd}
                        onChange={(e) => setQtd(e.target.value.replace(/\D/g, ""))}
                        onBlur={() => touch("qtd")}
                        aria-invalid={!!qtyErr || undefined}
                        aria-describedby={qtyErr ? "fQtd-erro" : undefined}
                        className={field}
                      />
                      {qtyErr && (
                        <p id="fQtd-erro" className={errText}>
                          {qtyErr}
                        </p>
                      )}
                    </>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <label htmlFor="fData" className={label}>
                    {floral ? order.labels.dateFloral : order.labels.date}
                  </label>
                  <DateField id="fData" value={data} onChange={setData} onBlur={() => touch("data")} error={dateErr} />
                  <label htmlFor="fNome" className={label}>
                    {order.labels.name}
                  </label>
                  <input
                    ref={nameRef}
                    id="fNome"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder={order.labels.namePlaceholder}
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    onBlur={() => touch("nome")}
                    aria-invalid={!!nameErr || undefined}
                    aria-describedby={nameErr ? "fNome-erro" : undefined}
                    className={field}
                  />
                  {nameErr && (
                    <p id="fNome-erro" className={errText}>
                      {nameErr}
                    </p>
                  )}
                  <label htmlFor="fObs" className={label}>
                    {order.labels.idea}
                  </label>
                  <input
                    id="fObs"
                    type="text"
                    placeholder={order.labels.ideaPlaceholder}
                    value={obs}
                    onChange={(e) => setObs(e.target.value)}
                    className={field}
                  />
                </>
              )}

              {step === 4 && (
                <>
                  <label htmlFor="fMsg" className={label}>
                    {order.labels.message}
                  </label>
                  <textarea
                    id="fMsg"
                    ref={msgRef}
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className={`${field} min-h-[150px] resize-y text-[15px] leading-[1.5]`}
                  />
                  <p aria-live="polite" className="mt-2.5 mb-[1em] min-h-[1.2em] text-[13px] text-ink-2">
                    {ok}
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex flex-wrap justify-between gap-2.5">
              <button
                type="button"
                className="btn btn-ghost"
                style={{ visibility: step > 1 ? "visible" : "hidden" }}
                onClick={() => step > 1 && go((step - 1) as Step)}
              >
                {order.buttons.back}
              </button>
              <div className="flex flex-wrap gap-2.5">
                {step < 4 ? (
                  <button type="button" className="btn" disabled={!canNext} onClick={() => go((step + 1) as Step)}>
                    {order.buttons.next}
                  </button>
                ) : (
                  <>
                    <button type="button" className="btn btn-ghost" onClick={() => copy(order.feedback.copied)}>
                      {order.buttons.copy}
                    </button>
                    <a
                      className="btn btn-ghost"
                      href={contact.instagramDmUrl}
                      target="_blank"
                      rel="noopener"
                      onClick={() => copy(order.feedback.instagram)}
                    >
                      {order.buttons.instagram}
                    </a>
                    <a
                      className="btn"
                      href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(msg)}`}
                      target="_blank"
                      rel="noopener"
                      onClick={() => setOk(order.feedback.whatsapp)}
                    >
                      {order.buttons.whatsapp}
                    </a>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
