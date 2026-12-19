"use client";

import { useEffect, type ComponentType, type CSSProperties, type ReactNode } from "react";
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ClipboardListIcon,
  DatabaseIcon,
  HouseIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  MonitorSmartphoneIcon,
  PanelLeftIcon,
  PrinterIcon,
  ReceiptTextIcon,
  ScaleIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  StoreIcon,
  TruckIcon,
  WalletIcon,
} from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback } from "@/components/vitrine/ui/avatar";
import { Badge } from "@/components/vitrine/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/vitrine/ui/breadcrumb";
import { Button } from "@/components/vitrine/ui/button";
import { Separator } from "@/components/vitrine/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/vitrine/ui/sidebar";
import { ESTABLISHMENT, OPERATOR, TERMINAL } from "./lib/data";

/*
 * Peças comuns das telas da vitrine, copiadas das telas do sistema (veloztPdv, apps/web/src/components). São
 * só para ver: nada aqui navega nem guarda estado.
 */

/** Ícone de 20 px nos itens de primeiro nível e o destaque azul só no selecionado (nav-main.tsx, PEND-161). */
export const SIDEBAR_ACTIVE =
  "data-active:bg-sidebar-active data-active:text-sidebar-active-foreground data-active:[&>svg]:text-sidebar-active-foreground";
const RAIL = "h-10 [&>svg:first-child]:size-5";

/**
 * O SidebarProvider do shadcn liga o Ctrl+B na janela inteira (abre e fecha a sidebar e grava um cookie). No site
 * a sidebar é só imagem: o atalho é barrado antes de chegar a ele, e o do navegador continua valendo.
 */
function useSidebarShortcutShield() {
  useEffect(() => {
    const shield = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "b") event.stopImmediatePropagation();
    };
    window.addEventListener("keydown", shield, true);
    return () => window.removeEventListener("keydown", shield, true);
  }, []);
}

export function StaticSidebarProvider({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  useSidebarShortcutShield();
  return (
    <SidebarProvider open onOpenChange={() => undefined} className={cn("h-full min-h-0", className)} style={style}>
      {children}
    </SidebarProvider>
  );
}

export function BrandLogo({ variant = "logo", className }: { variant?: "logo" | "mark"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={variant === "logo" ? "/brand/blackprimary-velozt.svg" : "/vitrine/iconprimary-velozt.svg"}
      alt=""
      className={cn("h-8 w-auto", className)}
    />
  );
}

/** Mesa em 3D, desenhada para tamanho pequeno (pdv/table-icon.tsx). */
export function TableIconSmall({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cn("size-5.5 shrink-0", className)}>
      <g className="fill-[#374151]">
        <polygon points="3.2,10.6 5.8,11.9 5.8,19.6 3.2,18.3" />
        <polygon points="10.6,14.8 12,15.5 12,22 10.6,21.3" />
      </g>
      <g className="fill-[#1F2937]">
        <polygon points="18.2,11.9 20.8,10.6 20.8,18.3 18.2,19.6" />
        <polygon points="12,15.5 13.4,14.8 13.4,21.3 12,22" />
      </g>
      <polygon points="2,8 12,13 12,15.6 2,10.6" fill="#0050C0" />
      <polygon points="12,13 22,8 22,10.6 12,15.6" fill="#0034BE" />
      <polygon points="12,3 22,8 12,13 2,8" fill="#1E9CD7" />
    </svg>
  );
}

/** Pré-conta em 3D (pdv/pre-bill-icon.tsx). */
export function PreBillIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={cn("size-6 shrink-0", className)}>
      <polygon points="44.5,16.75 43,17.5 43,54.5 44.5,53.75" fill="#BFE3F5" />
      <polygon points="22.5,5.75 44.5,16.75 43,17.5 21,6.5" fill="#E3F3FB" />
      <polygon
        points="21,6.5 43,17.5 43,54.5 41.62,51.31 40.25,53.12 38.88,49.94 37.5,51.75 36.12,48.56 34.75,50.38 33.38,47.19 32,49 30.62,45.81 29.25,47.62 27.88,44.44 26.5,46.25 25.12,43.06 23.75,44.88 22.38,41.69 21,43.5"
        fill="#FFFFFF"
        stroke="#BFE3F5"
        strokeWidth="0.6"
        strokeLinejoin="round"
      />
      <polygon points="24,15 40,23 40,19.5 24,11.5" fill="#1E9CD7" />
      <polygon points="24,20 33.5,24.75 33.5,23.35 24,18.6" fill="#A3C8EE" />
      <polygon points="36.5,26.25 40,28 40,26.6 36.5,24.85" fill="#A3C8EE" />
      <polygon points="24,23.5 33.5,28.25 33.5,26.85 24,22.1" fill="#A3C8EE" />
      <polygon points="36.5,29.75 40,31.5 40,30.1 36.5,28.35" fill="#A3C8EE" />
      <polygon points="24,27 33.5,31.75 33.5,30.35 24,25.6" fill="#A3C8EE" />
      <polygon points="36.5,33.25 40,35 40,33.6 36.5,31.85" fill="#A3C8EE" />
      <polygon points="24,36.5 30.5,39.75 30.5,37.25 24,34" fill="#1F2937" />
      <polygon points="34,41.5 40,44.5 40,42 34,39" fill="#0050C0" />
    </svg>
  );
}

/** Sineta da produção em 3D (pdv/production-icon.tsx). */
export function ProductionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={cn("size-6 shrink-0", className)}>
      <path d="M10,42 L10,46 A22,11 0 0 0 54,46 L54,42 Z" className="fill-[#1F2937]" />
      <ellipse cx="32" cy="42" rx="22" ry="11" className="fill-[#4B5563]" />
      <path d="M16,42 A16,18 0 0 1 48,42 A16,8 0 0 1 16,42 Z" fill="#1E9CD7" />
      <path d="M16,42 A16,8 0 0 0 48,42 L47.6,38.5 A15.6,7.6 0 0 1 16.4,38.5 Z" fill="#0050C0" />
      <ellipse cx="25" cy="31" rx="3.2" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(35 25 31)" />
      <path d="M29,21 L29,25 A3,1.5 0 0 0 35,25 L35,21 Z" className="fill-[#1F2937]" />
      <ellipse cx="32" cy="21" rx="3" ry="1.5" className="fill-[#4B5563]" />
      <path d="M26.5,19 L26.5,20.5 A5.5,2.4 0 0 0 37.5,20.5 L37.5,19 Z" className="fill-[#1F2937]" />
      <ellipse cx="32" cy="19" rx="5.5" ry="2.4" className="fill-[#4B5563]" />
    </svg>
  );
}

/* ---------- Retaguarda ---------- */

type Icon = ComponentType<{ className?: string }>;
type SubNode = { title: string; icon: Icon; active?: boolean; soon?: boolean };
export type BackofficeSection = { title: string; children: SubNode[]; group?: { title: string; icon: Icon } };

const TOP: { title: string; icon: Icon; children?: true }[] = [
  { title: "Home", icon: HouseIcon },
  { title: "Dashboard", icon: LayoutDashboardIcon },
  { title: "Cadastros", icon: DatabaseIcon, children: true },
  { title: "Estoque", icon: TruckIcon, children: true },
  { title: "Emissores fiscais", icon: ScaleIcon, children: true },
  { title: "Relatórios", icon: ClipboardListIcon, children: true },
  { title: "Configurações", icon: SettingsIcon, children: true },
  { title: "Segurança", icon: ShieldCheckIcon, children: true },
];

function SubItems({ nodes, compact = false }: { nodes: SubNode[]; compact?: boolean }) {
  return nodes.map((node) => (
    <SidebarMenuSubItem key={node.title}>
      <SidebarMenuSubButton
        isActive={node.active}
        aria-disabled={node.soon || undefined}
        className={cn(SIDEBAR_ACTIVE, compact && "[&>svg]:size-3.5")}
        render={<span />}
      >
        <node.icon />
        <span className="truncate">{node.title}</span>
        {node.soon ? (
          <Badge variant="outline" className="ml-auto shrink-0 px-1.5 font-normal">
            em breve
          </Badge>
        ) : null}
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  ));
}

/** A sidebar da retaguarda (app-sidebar.tsx): logo, busca, menu, Abrir PDV e o usuário. */
function BackofficeSidebar({ active, section }: { active: string; section?: BackofficeSection }) {
  return (
    <Sidebar collapsible="none" className="h-full border-r border-sidebar-border">
      <SidebarHeader>
        <div className="flex h-12 items-center px-3">
          <BrandLogo className="h-5" />
        </div>
      </SidebarHeader>
      <SidebarSeparator className="data-horizontal:w-auto" />
      <SidebarContent>
        <SidebarGroup className="pb-0">
          <SidebarGroupContent className="relative">
            <SidebarInput placeholder="Buscar no menu" className="pl-8 text-sm" readOnly tabIndex={-1} />
            <SearchIcon className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarMenu>
            {TOP.map((item) => {
              const open = section?.title === item.title;
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton isActive={item.title === active} className={cn(SIDEBAR_ACTIVE, RAIL)} render={<span />}>
                    <item.icon />
                    <span>{item.title}</span>
                    {item.children ? <ChevronRightIcon className={cn("ml-auto", open && "rotate-90")} /> : null}
                  </SidebarMenuButton>
                  {open && section ? (
                    <SidebarMenuSub>
                      {section.group ? (
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton render={<span />} className="w-full">
                            <section.group.icon />
                            <span>{section.group.title}</span>
                            <ChevronRightIcon className="ml-auto rotate-90" />
                          </SidebarMenuSubButton>
                          <SidebarMenuSub className="mr-0 pr-0">
                            <SubItems nodes={section.children} compact />
                          </SidebarMenuSub>
                        </SidebarMenuSubItem>
                      ) : (
                        <SubItems nodes={section.children} />
                      )}
                    </SidebarMenuSub>
                  ) : null}
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<span />} className={cn("h-10 rounded-lg bg-primary px-3 font-medium text-primary-foreground hover:bg-primary/85 hover:text-primary-foreground", RAIL)}>
              <MonitorSmartphoneIcon />
              <span>Abrir PDV</span>
              <ArrowUpRightIcon className="ml-auto opacity-80" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <UserButton detail={OPERATOR.email} />
      </SidebarFooter>
    </Sidebar>
  );
}

function UserButton({ detail }: { detail: string }) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" render={<span />}>
          <Avatar>
            <AvatarFallback className="bg-vz-gradient font-medium text-white">{OPERATOR.initials}</AvatarFallback>
          </Avatar>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-medium">{OPERATOR.name}</span>
            <span className="truncate text-xs">{detail}</span>
          </div>
          <ChevronsUpDownIcon className="ml-auto size-4" />
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

/** A retaguarda (app/(app)/layout.tsx): sidebar, cabeçalho com o estabelecimento e a seção, e a página. */
export function BackofficeShell({ active, section, page, children }: { active: string; section?: BackofficeSection; page: string; children: ReactNode }) {
  return (
    <StaticSidebarProvider className="bg-background">
      <BackofficeSidebar active={active} section={section} />
      <main className="flex min-w-0 flex-1 flex-col bg-background">
        <header className="flex h-16 shrink-0 items-center gap-2 pr-4">
          <div className="flex min-w-0 items-center gap-2 px-4">
            <Button variant="ghost" size="icon-sm" className="-ml-1" tabIndex={-1}>
              <PanelLeftIcon />
            </Button>
            <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-auto" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="min-w-0">
                  <Button variant="outline" className="h-9 max-w-full gap-2 rounded-lg pr-2 pl-1.5 font-normal shadow-xs" tabIndex={-1}>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-vz-gradient text-white shadow-sm">
                      <StoreIcon className="size-3.5" />
                    </span>
                    <span className="truncate font-medium text-foreground">{ESTABLISHMENT.name}</span>
                    <span className="inline-flex shrink-0 items-center rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground tabular-nums">
                      ID {ESTABLISHMENT.code}
                    </span>
                    <ChevronsUpDownIcon className="size-3.5 shrink-0 text-muted-foreground" />
                  </Button>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{page}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden p-4 pt-0">{children}</div>
      </main>
    </StaticSidebarProvider>
  );
}

/* ---------- PDV ---------- */

export type PdvScreen = "tables" | "sales" | "report";
const PDV_TITLES: Record<PdvScreen, string> = { tables: "Mesas", sales: "Vendas", report: "Relatório" };
const RAIL_ITEM = cn(SIDEBAR_ACTIVE, "h-11 [&_svg]:size-5");

/**
 * O PDV no computador (pdv-app.tsx): a sidebar com Mesas, Caixa, Vendas e Relatório, aberta com os nomes ou
 * recolhida no trilho de ícones (`rail`, como no tablet), e o cabeçalho com a tela, a impressão e o terminal.
 */
export function PdvShell({ screen, rail = false, cashBadge = "Aberto", children }: { screen: PdvScreen; rail?: boolean; cashBadge?: string; children: ReactNode }) {
  const items: { key: PdvScreen | "cash"; title: string; icon: Icon }[] = [
    { key: "tables", title: "Mesas", icon: LayoutGridIcon },
    { key: "cash", title: "Caixa", icon: WalletIcon },
    { key: "sales", title: "Vendas", icon: ReceiptTextIcon },
    { key: "report", title: "Relatório", icon: ClipboardListIcon },
  ];
  return (
    <StaticSidebarProvider className="bg-background" style={rail ? ({ "--sidebar-width": "3.75rem" } as CSSProperties) : undefined}>
      <Sidebar collapsible="none" className="h-full border-r border-sidebar-border">
        <SidebarHeader className="h-14 shrink-0 justify-center border-b border-sidebar-border p-0">
          <div className={cn("flex items-center px-4", rail && "justify-center px-0")}>
            {rail ? <BrandLogo variant="mark" className="h-auto w-7" /> : <BrandLogo className="h-5" />}
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-1">
              {items.map((item) => (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton isActive={item.key === screen} className={cn(RAIL_ITEM, rail && "size-11! justify-center p-3!")} render={<span />}>
                    <item.icon />
                    {rail ? null : <span>{item.title}</span>}
                    {!rail && item.key === "cash" ? (
                      <Badge variant="outline" className="ml-auto font-normal">
                        {cashBadge}
                      </Badge>
                    ) : null}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          {rail ? (
            <div className="flex justify-center py-1.5">
              <Avatar>
                <AvatarFallback className="bg-vz-gradient font-medium text-white">{OPERATOR.initials}</AvatarFallback>
              </Avatar>
            </div>
          ) : (
            <UserButton detail={OPERATOR.role} />
          )}
        </SidebarFooter>
      </Sidebar>
      <main className="flex min-w-0 flex-1 flex-col bg-background">
        <PdvHeader title={PDV_TITLES[screen]} leading />
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
      </main>
    </StaticSidebarProvider>
  );
}

export function PdvHeader({ title, leading = false }: { title: string; leading?: boolean }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      {leading ? (
        <>
          <Button variant="ghost" size="icon-sm" className="size-9" tabIndex={-1}>
            <PanelLeftIcon />
          </Button>
          <Separator orientation="vertical" className="mr-1 data-vertical:h-5 data-vertical:self-auto" />
        </>
      ) : null}
      <div className="min-w-0 flex-1 leading-tight">
        <h1 className="truncate text-base font-medium">{title}</h1>
        <p className="truncate text-xs text-muted-foreground">{ESTABLISHMENT.name}</p>
      </div>
      <Button variant="ghost" size="icon" className="size-9 text-muted-foreground" tabIndex={-1}>
        <PrinterIcon />
      </Button>
      <Badge variant="outline" className="h-7 max-w-36 px-2.5 font-normal text-muted-foreground">
        <span className="truncate">{TERMINAL}</span>
      </Badge>
    </header>
  );
}

/** Barra de baixo do PDV no celular (PdvBottomNav). */
export function PdvBottomNav({ screen }: { screen: PdvScreen }) {
  const item =
    "flex h-16 min-w-0 flex-col items-center justify-center gap-1 px-1 text-xs text-muted-foreground aria-[current=page]:text-primary [&_svg]:size-5";
  const entries: { key: PdvScreen | "cash"; title: string; icon: Icon }[] = [
    { key: "tables", title: "Mesas", icon: LayoutGridIcon },
    { key: "cash", title: "Caixa", icon: WalletIcon },
    { key: "sales", title: "Vendas", icon: ReceiptTextIcon },
    { key: "report", title: "Relatório", icon: ClipboardListIcon },
  ];
  return (
    <nav className="grid shrink-0 auto-cols-fr grid-flow-col border-t bg-sidebar pb-5">
      {entries.map((entry) => (
        <span key={entry.key} className={item} aria-current={entry.key === screen ? "page" : undefined}>
          <entry.icon />
          {entry.title}
        </span>
      ))}
      <span className={item}>
        <Avatar className="size-6">
          <AvatarFallback className="bg-vz-gradient text-[11px] font-medium text-white">{OPERATOR.initials}</AvatarFallback>
        </Avatar>
        <span className="max-w-full truncate">{OPERATOR.name.split(" ")[0]}</span>
      </span>
    </nav>
  );
}

/* ---------- Diálogo ---------- */

/**
 * O diálogo do shadcn abre num portal, fora da tela escalada. Na vitrine, o mesmo desenho (DialogOverlay e
 * DialogContent de ui/dialog.tsx), parado no lugar, dentro da tela; o véu fica sem o desfoque, para a tela de
 * trás continuar legível.
 */
export function StaticDialog({ title, description, className, overlay = true, children }: { title: string; description?: ReactNode; className?: string; overlay?: boolean; children: ReactNode }) {
  return (
    <>
      {overlay ? <div className="absolute inset-0 z-40 bg-black/10" /> : null}
      <div
        className={cn(
          "absolute top-1/2 left-1/2 z-50 grid w-full max-w-sm -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10",
          className,
        )}
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-base leading-none font-medium">{title}</h2>
          {description}
        </div>
        {children}
      </div>
    </>
  );
}
