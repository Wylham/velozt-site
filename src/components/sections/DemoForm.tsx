"use client";

import { AlertCircle, Check, Loader2, MessageCircle } from "lucide-react";
import { lazy, Suspense, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import type CaptchaWidget from "@hcaptcha/react-hcaptcha";
import { SiteLink } from "@/components/ui/SiteLink";
import { site } from "@/config/site";

type State = "idle" | "sending" | "done" | "error" | "captcha";
type Sent = { name: string; company: string; email: string; phone: string };

// hCaptcha só aparece e é exigido quando há sitekey em site.forms (liga/desliga em src/config/site.ts).
const CAPTCHA_SITEKEY: string = site.forms.hcaptchaSitekey;
const HCaptcha = lazy(() => import("@hcaptcha/react-hcaptcha"));

// Estrutura e medidas no padrão dos formulários do shadcn/ui, com as cores do site.
const card = "rounded-xl border border-line bg-white text-ink shadow-sm";
const control =
  "w-full min-w-0 rounded-md border border-line bg-white px-3 text-base text-ink shadow-xs outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-gray-400 focus-visible:border-brand-500 focus-visible:ring-[3px] focus-visible:ring-brand-500/20 sm:text-sm";
const button =
  "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-[background-color,border-color,color] duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-brand-500/30 disabled:pointer-events-none disabled:opacity-60";

function Field({ id, label, optional, children }: { id: string; label: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium leading-none">
        {label}
        {optional && <span className="font-normal text-ink-mute"> (opcional)</span>}
      </label>
      {children}
    </div>
  );
}

function SuccessCard({ sent, onRestart }: { sent: Sent; onRestart: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const firstName = sent.name.split(/\s+/)[0];

  // Leva o foco ao título: leitores de tela anunciam o resultado e a página não "pula" com a troca de altura.
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  const action =
    "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-sm font-medium transition-[background-color,border-color] duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-white/50";

  return (
    <div
      role="status"
      className="bg-brand-gradient rounded-xl p-8 text-white shadow-lift transition-[opacity,translate] duration-500 ease-out starting:opacity-0 motion-safe:starting:translate-y-2 sm:p-10"
    >
      <span className="grid size-16 place-items-center rounded-full bg-white text-brand-700 ring-8 ring-white/20 transition-[scale,opacity] delay-150 duration-500 ease-out starting:opacity-0 motion-safe:starting:scale-50">
        <Check className="size-8" strokeWidth={2.75} aria-hidden />
      </span>
      <h3 ref={heading} tabIndex={-1} className="mt-7 text-2xl font-semibold leading-tight outline-none sm:text-3xl">
        Solicitação enviada{firstName && `, ${firstName}`}!
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-white/85">
        Recebemos os dados{sent.company && <> de <strong className="font-semibold text-white">{sent.company}</strong></>}. Nossa
        equipe vai entrar em contato pelo e-mail <strong className="break-all font-semibold text-white">{sent.email}</strong> para
        combinar a demonstração.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={site.contact.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${action} bg-white text-brand-700 hover:bg-brand-50`}
        >
          <MessageCircle className="size-4" strokeWidth={2} aria-hidden />
          Adiantar pelo WhatsApp
        </a>
        <button type="button" onClick={onRestart} className={`${action} border border-white/40 text-white hover:bg-white/10`}>
          Nova solicitação
        </button>
      </div>
    </div>
  );
}

export function DemoForm() {
  const [state, setState] = useState<State>("idle");
  const [sent, setSent] = useState<Sent | null>(null);
  const [token, setToken] = useState("");
  // O widget padrão tem 303px fixos: em telas estreitas usa o formato compacto. Definido após montar, para não divergir do HTML do servidor.
  const [captchaSize, setCaptchaSize] = useState<"normal" | "compact" | null>(null);
  const captcha = useRef<CaptchaWidget>(null);
  const id = useId();

  useEffect(() => {
    if (CAPTCHA_SITEKEY) setCaptchaSize(window.matchMedia("(max-width: 399px)").matches ? "compact" : "normal");
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (CAPTCHA_SITEKEY && !token) {
      setState("captcha");
      return;
    }
    setState("sending");
    const data = new FormData(form);
    data.append("access_key", site.forms.web3formsAccessKey);
    if (CAPTCHA_SITEKEY) data.append("h-captcha-response", token);
    data.append("subject", `Solicitação de demonstração: ${data.get("company") || data.get("name")}`);
    data.append("from_name", "Site Velozt");
    try {
      // O plano gratuito do Web3Forms só aceita envios feitos pelo navegador, por isso não há rota própria.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.success) throw new Error(json?.message || String(res.status));
      const text = (key: string) => String(data.get(key) ?? "").trim();
      setSent({ name: text("name"), company: text("company"), email: text("email"), phone: text("phone") });
      form.reset();
      setState("done");
    } catch {
      setState("error");
    } finally {
      // Cada token vale para um único envio.
      captcha.current?.resetCaptcha();
      setToken("");
    }
  }

  if (state === "done" && sent) {
    return (
      <SuccessCard
        sent={sent}
        onRestart={() => {
          setSent(null);
          setState("idle");
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className={`${card} grid gap-5 p-6 sm:p-8`} aria-label="Solicitar demonstração">
      <Field id={`${id}-name`} label="Nome">
        <input id={`${id}-name`} name="name" required placeholder="Seu nome" autoComplete="name" maxLength={120} className={`${control} h-10`} />
      </Field>
      <Field id={`${id}-company`} label="Restaurante">
        <input id={`${id}-company`} name="company" required placeholder="Nome do restaurante" autoComplete="organization" maxLength={120} className={`${control} h-10`} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-email`} label="E-mail">
          <input id={`${id}-email`} name="email" type="email" required placeholder="voce@restaurante.com.br" autoComplete="email" maxLength={160} className={`${control} h-10`} />
        </Field>
        <Field id={`${id}-phone`} label="Telefone" optional>
          <input id={`${id}-phone`} name="phone" type="tel" placeholder="(00) 00000-0000" autoComplete="tel" maxLength={40} className={`${control} h-10`} />
        </Field>
      </div>
      <Field id={`${id}-message`} label="Mensagem" optional>
        <textarea id={`${id}-message`} name="message" rows={4} placeholder="Conte um pouco sobre a sua operação" maxLength={1000} className={`${control} resize-none py-2.5`} />
      </Field>
      {/* Campo isca do Web3Forms contra robôs: se vier marcado, o envio é descartado. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {/* Altura reservada para o widget não empurrar o botão quando carregar. */}
      {CAPTCHA_SITEKEY && (
        <div className={captchaSize === "compact" ? "min-h-36" : "min-h-[78px]"}>
          <Suspense fallback={null}>
            {captchaSize && (
              <HCaptcha
                ref={captcha}
                sitekey={CAPTCHA_SITEKEY}
                size={captchaSize}
                reCaptchaCompat={false}
                onVerify={(t) => {
                  setToken(t);
                  setState((s) => (s === "captcha" ? "idle" : s));
                }}
                onExpire={() => setToken("")}
                onError={() => setToken("")}
              />
            )}
          </Suspense>
        </div>
      )}

      {(state === "error" || state === "captcha") && (
        <p role="alert" className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
          <AlertCircle className="size-4 shrink-0" strokeWidth={2} aria-hidden />
          {state === "captcha" ? "Confirme a verificação acima para enviar." : "Não foi possível enviar. Tente novamente."}
        </p>
      )}

      <div className="grid gap-3">
        <p className="text-sm leading-relaxed text-ink-soft">
          Usamos seus dados para responder ao pedido de demonstração. Consulte a{" "}
          <SiteLink
            href="/politica-de-privacidade"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Política de Privacidade (abre em nova aba)"
            className="font-medium text-brand-600 underline underline-offset-2 hover:text-brand-700"
          >
            Política de Privacidade
          </SiteLink>
          .
        </p>
        <button type="submit" disabled={state === "sending"} className={`${button} w-full bg-brand-600 text-white shadow-xs hover:bg-brand-700`}>
          {state === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden />}
          Solicitar demonstração
        </button>
      </div>
    </form>
  );
}
