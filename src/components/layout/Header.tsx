"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const { columns, footer } = site.solutionsMenu;
/** Tolerância para o mouse atravessar o espaço entre o gatilho e o painel. */
const CLOSE_DELAY = 140;

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href.split("/").slice(0, 2).join("/")}/`);

export function Header() {
  const pathname = usePathname() ?? "/";
  const [solutionsMenu, setSolutionsMenu] = useState<"hover" | "click" | null>(null);
  const solutionsOpen = solutionsMenu !== null;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutions, setMobileSolutions] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  /* ---------- Mega menu (desktop) ---------- */
  const closeSolutions = useCallback(() => {
    clearTimeout(closeTimer.current);
    setSolutionsMenu(null);
  }, []);
  const scheduleClose = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(closeSolutions, CLOSE_DELAY);
  }, [closeSolutions]);
  const cancelClose = useCallback(() => clearTimeout(closeTimer.current), []);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  /* ---------- Card suspenso (mobile) ---------- */
  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileSolutions(false);
  }, []);

  useEffect(() => {
    closeSolutions();
    closeMobile();
  }, [pathname, closeSolutions, closeMobile]);

  // No layout de desktop o card não existe.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => (mq.matches ? closeMobile() : closeSolutions());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [closeMobile, closeSolutions]);

  /* ---------- Comum ---------- */
  useEffect(() => {
    if (!solutionsOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (solutionsOpen) {
        closeSolutions();
        triggerRef.current?.focus();
      }
      if (mobileOpen) {
        closeMobile();
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [solutionsOpen, mobileOpen, closeSolutions, closeMobile]);

  // Sem borda, a pílula se destaca pelo fundo: cinza-azulado sobre páginas brancas e branca
  // onde o topo já é a faixa mist (blog, artigos e soluções).
  const onMistBand = pathname.startsWith("/blog") || pathname.startsWith("/solucoes");
  // Com o mega menu aberto, pílula e painel mantêm esse mesmo fundo (opaco) e formam um bloco só.
  const surface = onMistBand ? "bg-white" : "bg-mist";

  const linkClass = (href: string) =>
    `text-[15px] font-medium transition-colors duration-150 hover:text-ink ${isActive(pathname, href) ? "text-ink" : "text-ink-soft"}`;

  return (
    <>
      {/* Não é fixo: rola com a página. A altura total vem de --header-h (globals.css), que as
          faixas do topo usam para passar por trás da pílula. */}
      <header className="relative z-50 h-[var(--header-h)]">
        <div className="mx-auto w-full max-w-[1200px] px-3 pt-3 sm:px-8 lg:pt-6">
          {/* A pílula e o painel formam um só bloco: tudo aqui conta como "dentro do menu" para o mouse. */}
          <div
            className="relative h-16 lg:h-20"
            onMouseEnter={cancelClose}
            onMouseLeave={solutionsOpen ? scheduleClose : undefined}
            onBlur={(event) => {
              if (event.currentTarget.contains(event.relatedTarget as Node)) return;
              if (solutionsOpen) closeSolutions();
              if (mobileOpen && event.relatedTarget) closeMobile();
            }}
          >
            <div
              className={`flex h-full items-center justify-between pl-5 pr-2 lg:pl-8 lg:pr-4 ${
                solutionsOpen
                  ? `rounded-t-[28px] ${surface}`
                  : `rounded-[40px] backdrop-blur-lg ${onMistBand ? "bg-white/70" : "bg-mist/90"}`
              }`}
            >
              <div className="flex min-w-0 items-center gap-10">
                <SiteLink
                  href="/"
                  onClick={() => {
                    closeSolutions();
                    closeMobile();
                  }}
                  aria-label="Velozt, ir para o início"
                  className="shrink-0 rounded-md"
                >
                  <Logo height={22} priority />
                </SiteLink>
                <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
                  {site.nav.map((n) =>
                    n.label === "Soluções" ? (
                      <div key={n.href} className="flex items-center">
                        <button
                          ref={triggerRef}
                          type="button"
                          className={`flex h-12 items-center gap-1 text-[15px] font-medium transition-colors duration-150 hover:text-ink ${
                            solutionsOpen || pathname.startsWith("/solucoes") ? "text-ink" : "text-ink-soft"
                          }`}
                          aria-expanded={solutionsOpen}
                          aria-controls="menu-solucoes"
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setSolutionsMenu((current) => current ?? "hover");
                          }}
                          onClick={() => {
                            // O primeiro clique depois de passar o mouse mantém o painel aberto.
                            cancelClose();
                            setSolutionsMenu((current) => current === "click" ? null : "click");
                          }}
                        >
                          Soluções
                          <ChevronDown
                            className={`size-4 transition-transform duration-200 ease-[var(--ease-out)] ${solutionsOpen ? "rotate-180" : ""}`}
                            strokeWidth={1.75}
                            aria-hidden
                          />
                        </button>
                        {/* Painel do mega menu: logo depois do gatilho no DOM (ordem do Tab), mas posicionado
                            em relação à casca. Nenhum ancestral daqui até a casca pode ter position,
                            filter ou backdrop-filter enquanto o menu está aberto. Abre sem animação. */}
                        <div
                          id="menu-solucoes"
                          className={`absolute inset-x-0 top-full hidden overflow-hidden rounded-b-2xl shadow-[0_24px_60px_-20px_rgb(17_24_39/0.22)] ${surface} ${
                            solutionsOpen ? "lg:block" : ""
                          }`}
                        >
                          <div className="mx-8 h-px bg-line/80" />
                          <div className="grid grid-cols-3 gap-x-10 px-8 pb-10 pt-8">
                            {columns.map((col) => (
                              <div key={col.title} className="group/col">
                                <p className="text-[14px] text-ink-mute">{col.title}</p>
                                {/* A linha da coluna ganha o gradiente da marca quando um item dela está em foco. */}
                                <div className="relative mt-3 h-px bg-ink/10">
                                  <span
                                    aria-hidden
                                    className="absolute inset-0 bg-gradient-to-r from-brand-700 via-brand-500 to-aqua opacity-0 transition-opacity duration-200 group-has-[a:hover]/col:opacity-100 group-has-[a:focus-visible]/col:opacity-100"
                                  />
                                </div>
                                <ul className="mt-5 space-y-5">
                                  {col.items.map((item) => (
                                    <li key={item.href}>
                                      <SiteLink href={item.href} onClick={closeSolutions} className="group block rounded-[4px]">
                                        <span className="flex items-center gap-1.5 text-[16px] text-ink">
                                          {item.label}
                                          <ArrowRight
                                            className="size-3.5 text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                                            strokeWidth={1.75}
                                            aria-hidden
                                          />
                                        </span>
                                        <span className="mt-1 block text-[14px] leading-snug text-ink-mute transition-colors duration-150 group-hover:text-ink group-focus-visible:text-ink">
                                          {item.description}
                                        </span>
                                      </SiteLink>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <SiteLink
                            href={footer.href}
                            onClick={closeSolutions}
                            className={`group flex items-center justify-between border-t border-line/80 px-8 py-5 transition-colors duration-150 ${
                              onMistBand ? "bg-mist/70 hover:bg-mist" : "bg-white/50 hover:bg-white"
                            }`}
                          >
                            <span className="text-[14px]">
                              <span className="font-medium text-ink">{footer.label}</span>
                              <span className="ml-2 text-ink-mute">{footer.description}</span>
                            </span>
                            <ArrowRight className="size-4 text-ink-soft" strokeWidth={1.75} aria-hidden />
                          </SiteLink>
                        </div>
                      </div>
                    ) : (
                      <SiteLink key={n.href} href={n.href} onMouseEnter={closeSolutions} onClick={closeSolutions} className={linkClass(n.href)}>
                        {n.label}
                      </SiteLink>
                    ),
                  )}
                </nav>
              </div>

              <div className="flex items-center gap-2">
                {/* Acesso ao sistema: ainda sem destino, entra o link quando o login estiver no ar. */}
                <button
                  type="button"
                  className="hidden h-12 items-center rounded-full px-5 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-white/70 lg:inline-flex"
                >
                  Entrar
                </button>
                {/* No celular a pílula leva uma versão curta do CTA, como no modelo. */}
                <div className="hidden min-[380px]:block sm:hidden">
                  <ButtonLink href={site.contact.whatsapp.href} size="sm" pill>
                    Solicitar demo
                  </ButtonLink>
                </div>
                <div className="hidden sm:block">
                  <ButtonLink href={site.contact.whatsapp.href} pill>
                    Solicitar demonstração
                  </ButtonLink>
                </div>
                <button
                  ref={menuButtonRef}
                  type="button"
                  className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-mist sm:size-12 lg:hidden"
                  aria-expanded={mobileOpen}
                  aria-controls="menu-mobile"
                  aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                  onClick={() => mobileOpen ? closeMobile() : setMobileOpen(true)}
                >
                  {mobileOpen ? (
                    <X className="size-5" strokeWidth={1.75} aria-hidden />
                  ) : (
                    <Menu className="size-5" strokeWidth={1.75} aria-hidden />
                  )}
                </button>
              </div>
            </div>

            {/* Card suspenso do mobile: cai logo abaixo da pílula, alinhado à direita. Fica fora da
                barra porque o backdrop-blur dela criaria outro bloco de referência. */}
            <div
              id="menu-mobile"
              inert={!mobileOpen}
              className={`absolute left-5 right-0 top-[calc(100%+8px)] max-h-[calc(100dvh-var(--header-h)-16px)] overflow-y-auto overscroll-contain rounded-[20px] border border-line/80 bg-white p-2 shadow-[0_24px_60px_-20px_rgb(17_24_39/0.28)] transition-opacity duration-150 lg:hidden ${
                mobileOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <nav aria-label="Principal (mobile)">
                <ul className="space-y-0.5">
                  {site.nav.map((n) =>
                    n.label === "Soluções" ? (
                      <li key={n.href}>
                        <button
                          type="button"
                          aria-expanded={mobileSolutions}
                          aria-controls="menu-mobile-solucoes"
                          onClick={() => setMobileSolutions((v) => !v)}
                          className={`flex h-11 w-full items-center gap-1 rounded-[12px] px-4 text-left text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-mist ${
                            pathname.startsWith("/solucoes") ? "bg-mist" : ""
                          }`}
                        >
                          Soluções
                          <ChevronDown
                            className={`size-4 text-ink-mute transition-transform duration-200 ease-[var(--ease-out)] ${mobileSolutions ? "rotate-180" : ""}`}
                            strokeWidth={1.75}
                            aria-hidden
                          />
                        </button>
                        <div id="menu-mobile-solucoes" hidden={!mobileSolutions} className="space-y-3 px-4 pb-3 pt-1">
                          {columns.map((col) => (
                            <div key={col.title}>
                              <p className="text-[13px] text-ink-mute">{col.title}</p>
                              <ul className="mt-1 border-l border-line pl-3">
                                {col.items.map((item) => (
                                  <li key={item.href}>
                                    <SiteLink
                                      href={item.href}
                                      onClick={closeMobile}
                                      aria-current={pathname === item.href ? "page" : undefined}
                                      className={`flex h-9 items-center text-[15px] transition-colors duration-150 hover:text-ink ${
                                        pathname === item.href ? "text-ink" : "text-ink-soft"
                                      }`}
                                    >
                                      {item.label}
                                    </SiteLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </li>
                    ) : (
                      <li key={n.href}>
                        <SiteLink
                          href={n.href}
                          onClick={closeMobile}
                          aria-current={isActive(pathname, n.href) ? "page" : undefined}
                          className={`flex h-11 items-center rounded-[12px] px-4 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-mist ${
                            isActive(pathname, n.href) ? "bg-mist" : ""
                          }`}
                        >
                          {n.label}
                        </SiteLink>
                      </li>
                    ),
                  )}
                  {/* Acesso ao sistema: ainda sem destino. */}
                  <li className="mt-1 border-t border-line/80 pt-1">
                    <button
                      type="button"
                      className="flex h-11 w-full items-center rounded-[12px] px-4 text-left text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-mist"
                    >
                      Entrar
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Fundo quase transparente: só existe para fechar o card com um toque fora dele. */}
      <div
        aria-hidden
        onClick={closeMobile}
        className={`fixed inset-0 z-40 bg-ink/5 transition-opacity duration-200 ease-[var(--ease-out)] lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </>
  );
}
