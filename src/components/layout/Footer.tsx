import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const { email, phone } = site.contact;
  const hasContact = Boolean(email || phone);
  return (
    // Rodapé escuro com o topo arredondado, encaixado sobre o fim da seção anterior.
    <footer className="relative -mt-8 rounded-t-[32px] bg-brand-900 text-white lg:-mt-12 lg:rounded-t-[48px]">
      <Container className="grid gap-10 pb-14 pt-16 md:grid-cols-[1.4fr_1fr_1fr] lg:pt-20">
        <div>
          <a
            href="/"
            aria-label="Voltar ao início"
            className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-4 focus-visible:ring-offset-brand-900"
          >
            <Logo variant="primary" height={20} />
          </a>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
            Plataforma de PDV e gestão operacional para Food Service, que conecta atendimento, pedidos, produção,
            pagamentos e controle de caixa.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="font-display text-[14px] font-semibold">Navegação</h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
            {site.footerNav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors duration-150 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-[14px] font-semibold">
            {hasContact || site.social.length ? "Contato" : "Informações"}
          </h2>
          <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
            {email && (
              <li>
                <a href={`mailto:${email}`} className="transition-colors duration-150 hover:text-white">
                  {email}
                </a>
              </li>
            )}
            {phone && (
              <li>
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="transition-colors duration-150 hover:text-white">
                  {phone}
                </a>
              </li>
            )}
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors duration-150 hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/politica-de-privacidade" className="transition-colors duration-150 hover:text-white">
                Política de privacidade
              </a>
            </li>
            <li>
              <a href="/termos-de-uso" className="transition-colors duration-150 hover:text-white">
                Termos de uso
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-[13px] text-white/55">
          © {new Date().getFullYear()} Velozt. Todos os direitos reservados.
        </Container>
      </div>
    </footer>
  );
}
