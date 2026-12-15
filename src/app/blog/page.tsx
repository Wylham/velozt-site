import type { Metadata } from "next";
import { BlogCta } from "@/components/blog/BlogCta";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { Container } from "@/components/ui/Container";
import { blogCategories, blogPosts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Atualizações, dicas e conteúdos para organizar a rotina do seu Food Service.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const summaries = blogPosts.map(({ slug, title, excerpt, category, date, author }) => ({
    slug, title, excerpt, category, date, author,
  }));
  return (
    <>
      <section className="-mt-[var(--header-h)] bg-mist pb-10 pt-[calc(var(--header-h)+48px)] lg:pb-12 lg:pt-[calc(var(--header-h)+56px)]">
        <Container>
          <h1 className="font-hero text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-[3.55rem]">Blog Posts</h1>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            Atualizações, dicas e conteúdos para organizar a rotina do seu Food Service.
          </p>
        </Container>
      </section>
      <BlogIndex posts={summaries} categories={blogCategories} />
      <BlogCta />
    </>
  );
}
