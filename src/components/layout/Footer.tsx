"use client";

import { SiteLink } from "@/components/ui/SiteLink";
import { Instagram, Linkedin, Youtube, type LucideIcon } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

const socialIcons: Record<string, LucideIcon> = { Instagram, LinkedIn: Linkedin, YouTube: Youtube };

const heading = "font-display text-[14px] font-semibold text-aqua";

const focus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-4 focus-visible:ring-offset-brand-900";

export function Footer({ year }: { year: number }) {
  const { email, whatsapp } = site.contact;
  return (
    // Rodapé escuro com o topo arredondado, encaixado sobre o fim da seção anterior.
    <footer className="relative -mt-8 rounded-t-[32px] bg-brand-900 text-white lg:-mt-12 lg:rounded-t-[48px]">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 pb-14 pt-16 md:grid-cols-4 lg:grid-cols-[1.35fr_1fr_1.15fr_0.85fr_1.1fr] lg:gap-x-8 lg:pt-20">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <SiteLink href="/" aria-label="Voltar ao início" className={`inline-block ${focus}`}>
            <Logo variant="white" height={20} />
          </SiteLink>
          <p className="mt-5 max-w-[17rem] text-[15px] leading-relaxed text-white/70">
            {site.tagline}
          </p>
          {site.social.length > 0 && (
            <ul aria-label="Redes sociais" className="mt-6 flex items-center gap-5">
              {site.social.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Velozt no ${s.label}`}
                      className={`block text-white/80 transition-colors duration-150 hover:text-white ${focus}`}
                    >
                      {Icon && <Icon className="size-[22px]" strokeWidth={1.75} aria-hidden />}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {site.footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className={heading}>{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
              {col.links.map((n) => (
                <li key={n.label}>
                  <SiteLink href={n.href} className="transition-colors duration-150 hover:text-white">
                    {n.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className={heading}>Fale com a gente</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            <li>
              <SiteLink href="/contato" className="text-white transition-colors duration-150 hover:text-white/75">
                Falar com um especialista
              </SiteLink>
            </li>
            <li>
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-aqua transition-colors duration-150 hover:text-white"
              >
                WhatsApp {whatsapp.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${email}`} className="text-white transition-colors duration-150 hover:text-white/75">
                {email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Velozt. Todos os direitos reservados.</p>
          <ul className="flex gap-5">
            <li>
              <SiteLink href="/politica-de-privacidade" className="transition-colors duration-150 hover:text-white">
                Política de privacidade
              </SiteLink>
            </li>
            <li>
              <SiteLink href="/termos-de-uso" className="transition-colors duration-150 hover:text-white">
                Termos de uso
              </SiteLink>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
