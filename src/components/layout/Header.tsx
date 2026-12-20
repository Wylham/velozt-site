"use client";

import { Dialog } from "@base-ui/react/dialog";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";

const { columns, footer } = site.solutionsMenu;
/** Tolerância para o mouse atravessar o espaço entre o gatilho e o painel. */
const CLOSE_DELAY = 140;

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href.split("/").slice(0, 2).join("/")}/`);

export function Header() {
  const pathname = usePathname() ?? "/";
  // Mega menu (desktop): Navigation Menu do Base UI. O valor é o item aberto ("solucoes") ou null.
  const [menuValue, setMenuValue] = useState<string | null>(null);
  const solutionsOpen = menuValue !== null;
  // Card do mobile: Dialog do Base UI (foco preso no card, página sem rolar, Esc fecha e o foco volta ao botão).
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutions, setMobileSolutions] = useState(false);
  const [cardPosition, setCardPosition] = useState<CSSProperties>();
  const shellRef = useRef<HTMLDivElement>(null);

  const closeSolutions = useCallback(() => setMenuValue(null), []);
  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileSolutions(false);
  }, []);
  const openMobile = useCallback(() => {
    // O card fica fixo na tela, logo abaixo da pílula e alinhado à direita dela, onde quer que a página esteja.
    const shell = shellRef.current?.getBoundingClientRect();
    if (shell) setCardPosition({ top: shell.bottom + 8, left: shell.left + 20, right: window.innerWidth - shell.right });
    setMobileOpen(true);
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

  // Sem borda, a pílula se destaca pelo fundo: cinza-azulado sobre páginas brancas e branca
  // onde o topo já é a faixa mist (blog, artigos e soluções).
  const onMistBand = pathname.startsWith("/blog") || pathname.startsWith("/solucoes");
  // Com o mega menu aberto, pílula e painel mantêm esse mesmo fundo (opaco) e formam um bloco só.
  const surface = onMistBand ? "bg-white" : "bg-mist";

  const linkClass = (href: string) =>
    `text-[15px] font-medium transition-colors duration-150 hover:text-ink ${isActive(pathname, href) ? "text-ink" : "text-ink-soft"}`;

  return (
    // Não é fixo: rola com a página. A altura total vem de --header-h (globals.css), que as
    // faixas do topo usam para passar por trás da pílula.
    <header className="relative z-50 h-[var(--header-h)]">
      <div className="mx-auto w-full max-w-[1200px] px-3 pt-3 sm:px-8 lg:pt-6">
        {/* A casca: o painel do mega menu e o card do mobile se posicionam a partir dela. */}
        <div ref={shellRef} className="relative h-16 lg:h-20">
          <div
            className={`flex h-full items-center justify-between pl-5 pr-2 lg:pl-8 lg:pr-4 ${
              solutionsOpen
                ? `rounded-t-[28px] ${surface}`
                : `rounded-[40px] backdrop-blur-lg ${onMistBand ? "bg-white/70" : "bg-mist/90"}`
            }`}
          >
            <div className="flex min-w-0 items-center gap-10">
              <SiteLink href="/" aria-label="Velozt, ir para o início" className="shrink-0 rounded-md">
                <Logo height={22} priority />
              </SiteLink>

              {/* Navigation Menu do Base UI: abre no hover (com tolerância para o mouse chegar ao painel), no clique
                  e pelo teclado; Esc fecha e devolve o foco ao gatilho. */}
              <NavigationMenu.Root
                aria-label="Principal"
                value={menuValue}
                onValueChange={(value) => setMenuValue((value as string | null) ?? null)}
                delay={0}
                closeDelay={CLOSE_DELAY}
                className="hidden lg:block"
              >
                <NavigationMenu.List className="flex items-center gap-8">
                  {site.nav.map((n) =>
                    n.label === "Soluções" ? (
                      <NavigationMenu.Item key={n.href} value="solucoes">
                        <NavigationMenu.Trigger
                          className={`flex h-12 items-center gap-1 text-[15px] font-medium outline-none transition-colors duration-150 hover:text-ink focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-brand-500 ${
                            solutionsOpen || pathname.startsWith("/solucoes") ? "text-ink" : "text-ink-soft"
                          }`}
                        >
                          Soluções
                          <NavigationMenu.Icon className="transition-transform duration-200 ease-[var(--ease-out)] data-popup-open:rotate-180">
                            <ChevronDown className="size-4" strokeWidth={1.75} aria-hidden />
                          </NavigationMenu.Icon>
                        </NavigationMenu.Trigger>
                        <NavigationMenu.Content>
                          <SolutionsPanel onMistBand={onMistBand} />
                        </NavigationMenu.Content>
                      </NavigationMenu.Item>
                    ) : (
                      <NavigationMenu.Item key={n.href}>
                        <NavigationMenu.Link render={<SiteLink href={n.href} />} className={linkClass(n.href)}>
                          {n.label}
                        </NavigationMenu.Link>
                      </NavigationMenu.Item>
                    ),
                  )}
                </NavigationMenu.List>

                {/* O painel ocupa a largura da pílula e cola embaixo dela: os dois formam um bloco só. Abre sem animação. */}
                <NavigationMenu.Portal>
                  <NavigationMenu.Positioner
                    anchor={shellRef}
                    side="bottom"
                    align="start"
                    sideOffset={0}
                    collisionAvoidance={{ side: "none", align: "none" }}
                    className="z-50 w-(--anchor-width)"
                  >
                    <NavigationMenu.Popup className={`overflow-hidden rounded-b-2xl shadow-[0_24px_60px_-20px_rgb(17_24_39/0.22)] outline-none ${surface}`}>
                      <NavigationMenu.Viewport />
                    </NavigationMenu.Popup>
                  </NavigationMenu.Positioner>
                </NavigationMenu.Portal>
              </NavigationMenu.Root>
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

              <Dialog.Root open={mobileOpen} onOpenChange={(open) => (open ? openMobile() : closeMobile())}>
                <Dialog.Trigger
                  className="grid size-10 place-items-center rounded-full text-ink transition-colors duration-150 hover:bg-mist sm:size-12 lg:hidden"
                  aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
                >
                  {mobileOpen ? <X className="size-5" strokeWidth={1.75} aria-hidden /> : <Menu className="size-5" strokeWidth={1.75} aria-hidden />}
                </Dialog.Trigger>
                <Dialog.Portal>
                  {/* Fundo quase transparente: só existe para fechar o card com um toque fora dele. */}
                  <Dialog.Backdrop className="fixed inset-0 z-40 bg-ink/5 transition-opacity duration-200 ease-[var(--ease-out)] data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden" />
                  {/* Card suspenso do mobile: cai logo abaixo da pílula, alinhado à direita. */}
                  <Dialog.Popup
                    aria-label="Menu"
                    style={cardPosition}
                    className="fixed z-50 max-h-[calc(100dvh-var(--header-h)-16px)] overflow-y-auto overscroll-contain rounded-[20px] border border-line/80 bg-white p-2 shadow-[0_24px_60px_-20px_rgb(17_24_39/0.28)] outline-none transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden"
                  >
                    <MobileNav pathname={pathname} solutionsOpen={mobileSolutions} toggleSolutions={() => setMobileSolutions((v) => !v)} onNavigate={closeMobile} />
                  </Dialog.Popup>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Painel do mega menu: três colunas de soluções e, embaixo, o link para a plataforma. */
function SolutionsPanel({ onMistBand }: { onMistBand: boolean }) {
  return (
    <>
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
                  <NavigationMenu.Link render={<SiteLink href={item.href} />} className="group block rounded-[4px]">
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
                  </NavigationMenu.Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <NavigationMenu.Link
        render={<SiteLink href={footer.href} />}
        className={`group flex items-center justify-between border-t border-line/80 px-8 py-5 transition-colors duration-150 ${
          onMistBand ? "bg-mist/70 hover:bg-mist" : "bg-white/50 hover:bg-white"
        }`}
      >
        <span className="text-[14px]">
          <span className="font-medium text-ink">{footer.label}</span>
          <span className="ml-2 text-ink-mute">{footer.description}</span>
        </span>
        <ArrowRight className="size-4 text-ink-soft" strokeWidth={1.75} aria-hidden />
      </NavigationMenu.Link>
    </>
  );
}

/** Navegação do card do mobile, com as soluções num grupo que abre e fecha. */
function MobileNav({
  pathname, solutionsOpen, toggleSolutions, onNavigate,
}: { pathname: string; solutionsOpen: boolean; toggleSolutions: () => void; onNavigate: () => void }) {
  return (
    <nav aria-label="Principal (mobile)">
      <ul className="space-y-0.5">
        {site.nav.map((n) =>
          n.label === "Soluções" ? (
            <li key={n.href}>
              <button
                type="button"
                aria-expanded={solutionsOpen}
                aria-controls="menu-mobile-solucoes"
                onClick={toggleSolutions}
                className={`flex h-11 w-full items-center gap-1 rounded-[12px] px-4 text-left text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-mist ${
                  pathname.startsWith("/solucoes") ? "bg-mist" : ""
                }`}
              >
                Soluções
                <ChevronDown
                  className={`size-4 text-ink-mute transition-transform duration-200 ease-[var(--ease-out)] ${solutionsOpen ? "rotate-180" : ""}`}
                  strokeWidth={1.75}
                  aria-hidden
                />
              </button>
              <div id="menu-mobile-solucoes" hidden={!solutionsOpen} className="space-y-3 px-4 pb-3 pt-1">
                {columns.map((col) => (
                  <div key={col.title}>
                    <p className="text-[13px] text-ink-mute">{col.title}</p>
                    <ul className="mt-1 border-l border-line pl-3">
                      {col.items.map((item) => (
                        <li key={item.href}>
                          <SiteLink
                            href={item.href}
                            onClick={onNavigate}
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
                onClick={onNavigate}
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
  );
}
