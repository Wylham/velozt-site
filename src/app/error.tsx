"use client";

import Link from "next/link";

export default function PageError() {
  return (
    <div role="alert" className="mx-auto max-w-xl px-5 py-28 text-center">
      <h1 className="text-3xl font-semibold">Não foi possível abrir esta página</h1>
      <p className="mt-4 text-ink-soft">Verifique sua conexão e tente novamente.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
        >
          Tentar novamente
        </button>
        <Link href="/" prefetch={false} className="font-medium text-brand-700 hover:underline">Voltar ao início</Link>
      </div>
    </div>
  );
}
