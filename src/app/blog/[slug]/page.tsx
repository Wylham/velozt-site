import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { blogPosts, getPost, getRelatedPosts } from "@/content/blog";
import { site } from "@/config/site";

const dateFmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T12:00:00`));

/** Link de texto do artigo: sublinhado fino na cor da marca, mais grosso no hover. */
const textLink =
  "underline decoration-brand-500 decoration-1 underline-offset-[5px] transition-[text-decoration-color,text-decoration-thickness] duration-150 hover:decoration-2";

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date },
  };
}

export default async function BlogPostRoute({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug);

  return (
    <>
      <Header />
      <main id="conteudo">
        <article>
          {/* Abertura: título grande e meta em duas linhas. A faixa sobe a altura do header
              para ficar atrás da pílula translúcida. */}
          <header className="-mt-[var(--header-h)] bg-mist pb-14 pt-[calc(var(--header-h)+48px)] lg:pb-16 lg:pt-[calc(var(--header-h)+56px)]">
            <Container>
              <h1 className="max-w-[18ch] font-blog text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]">
                {post.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{post.excerpt}</p>
              <div className="mt-6 space-y-1 text-[14px] text-ink-soft">
                <p>
                  Publicado em <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
                </p>
                <p>por {post.author}</p>
              </div>
            </Container>
          </header>

          {/* Corpo: coluna de leitura de 720px. */}
          <div className="px-5 pb-24 pt-14 sm:px-8 lg:pb-32 lg:pt-20">
            <div className="mx-auto max-w-[720px]">
              {post.sections.map((section, i) => (
                <section key={section.heading ?? i}>
                  {section.heading && (
                    <>
                      <hr className="mt-14 border-line" />
                      <h2 className="mt-14 font-blog text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                        {section.heading}
                      </h2>
                    </>
                  )}
                  {section.paragraphs.map((text, j) => (
                    <p
                      key={text}
                      className={`text-lg leading-[1.7] text-ink-soft ${j > 0 ? "mt-5" : section.heading ? "mt-4" : i > 0 ? "mt-5" : ""}`}
                    >
                      {text}
                    </p>
                  ))}
                </section>
              ))}

              {/* Fechamento: convite para conversar, dentro da coluna. */}
              <aside className="mt-16 rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8">
                <p className="text-[13px] font-medium text-brand-700">Velozt</p>
                <h2 className="mt-2 font-blog text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                  Quer saber mais? Fale com a gente
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-soft">
                  Conte como funciona a rotina do seu Food Service e nossa equipe mostra como a Velozt pode se encaixar nela.
                </p>
                <a
                  href={site.contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-brand-600 px-5 text-[15px] font-medium text-white transition-[background-color,scale] duration-150 hover:bg-brand-700 active:scale-[0.98]"
                >
                  Solicitar demonstração
                  <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
                </a>
              </aside>

              {related.length > 0 && (
                <nav aria-labelledby="relacionados-titulo" className="mt-16 border-t border-line pt-12">
                  <h2 id="relacionados-titulo" className="font-blog text-xl font-semibold tracking-[-0.01em] text-ink">
                    Você pode se interessar por
                  </h2>
                  <ul className="mt-6 space-y-4">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <a href={`/blog/${item.slug}`} className={`text-[17px] text-ink ${textLink}`}>
                          {item.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
