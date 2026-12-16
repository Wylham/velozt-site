import { ContentScroll } from "@/components/ui/ContentScroll";
import { Audience } from "@/components/sections/Audience";
import { Devices } from "@/components/sections/Devices";
import { Differentials } from "@/components/sections/Differentials";
import { Faq } from "@/components/sections/Faq";
// Features (Tudo para a rotina do salão) está desligada por ora: excesso de telas na home. Para voltar, reimporte e recoloque abaixo de <Platform />.
import { ClosingBanner } from "@/components/sections/ClosingBanner";
import { Hero } from "@/components/sections/Hero";
import { Platform } from "@/components/sections/Platform";
import { Plans } from "@/components/sections/Plans";
import { faqs } from "@/content";
import { site } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/icongradient-velozt.svg`,
      sameAs: site.social.map((s) => s.href),
    },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      description: site.description,
      url: site.url,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <ContentScroll />
      <Hero />
      <Platform />
      <Devices />
      <Audience />
      <Differentials />
      <Plans />
      <Faq />
      <ClosingBanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
