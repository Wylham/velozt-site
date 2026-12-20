import { ChevronRight } from "lucide-react";
import { SiteLink } from "@/components/ui/SiteLink";
import { site } from "@/config/site";

/*
 * Breadcrumb do shadcn (nav > ol > li, com separador e página atual marcada), com as cores do site.
 * Já publica a trilha em JSON-LD (BreadcrumbList), para o Google mostrar o caminho nos resultados.
 */

export type Crumb = { label: string; href?: string };

export function Breadcrumb({ items, className = "" }: { items: Crumb[]; className?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href && { item: new URL(item.href, site.url).toString() }),
    })),
  };

  return (
    <nav aria-label="Você está em" data-slot="breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-ink-mute">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {item.href && !last ? (
                <SiteLink href={item.href} className="rounded-sm transition-colors duration-150 hover:text-ink">
                  {item.label}
                </SiteLink>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "font-medium text-ink-soft" : undefined}>
                  {item.label}
                </span>
              )}
              {!last && <ChevronRight className="size-3.5 text-ink-mute/70" strokeWidth={1.75} aria-hidden />}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
