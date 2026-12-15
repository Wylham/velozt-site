"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site } from "@/config/site";

type State = "idle" | "sending" | "done" | "error";

const field =
  "mt-2 w-full rounded-[10px] border border-line bg-white px-4 text-[15px] text-ink placeholder:text-ink-mute/70 transition-[border-color,box-shadow] duration-150 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15";

export function DemoForm() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const data = new FormData(form);
    data.append("access_key", site.forms.web3formsAccessKey);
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
      form.reset();
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-[20px] border border-line bg-white p-8 text-ink shadow-lift">
        <CheckCircle2 className="size-8 text-ok" strokeWidth={1.5} aria-hidden />
        <h3 className="mt-4 text-2xl font-medium">Solicitação enviada</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">Recebemos seus dados e nossa equipe entrará em contato para combinar a demonstração.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[20px] border border-line bg-white p-6 text-ink shadow-lift sm:p-8" aria-label="Solicitar demonstração">
      <div className="grid gap-4">
        <label className="block text-[14px] font-medium">Nome
          <input name="name" required autoComplete="name" maxLength={120} className={`${field} h-12`} />
        </label>
        <label className="block text-[14px] font-medium">Restaurante
          <input name="company" required autoComplete="organization" maxLength={120} className={`${field} h-12`} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[14px] font-medium">E-mail
            <input name="email" type="email" required autoComplete="email" maxLength={160} className={`${field} h-12`} />
          </label>
          <label className="block text-[14px] font-medium">Telefone <span className="font-normal text-ink-mute">(opcional)</span>
            <input name="phone" type="tel" autoComplete="tel" maxLength={40} className={`${field} h-12`} />
          </label>
        </div>
        <label className="block text-[14px] font-medium">Mensagem <span className="font-normal text-ink-mute">(opcional)</span>
          <textarea name="message" rows={3} maxLength={1000} className={`${field} py-3`} />
        </label>
        {/* Campo isca do Web3Forms contra robôs: se vier marcado, o envio é descartado. */}
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      </div>
      {state === "error" && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-[14px] text-red-700">Não foi possível enviar sua solicitação agora. Confira os dados e tente novamente.</p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-[16px] font-medium text-white transition-[background-color,scale] duration-150 hover:bg-brand-700 active:scale-[0.98] disabled:opacity-70"
      >
        {state === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden />}
        Solicitar demonstração
      </button>
    </form>
  );
}
