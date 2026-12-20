import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/content";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-mist py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[minmax(22rem,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-20">
        <div className="mx-auto w-full lg:sticky lg:top-28">
          <SectionHeading id="faq-titulo" title={<>Tem dúvidas? <em>A gente responde</em></>} />

          <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mist">
            <Image
              src="/images/solucoes/chef-faq.jpg"
              alt="Chef pensando em uma dúvida"
              fill
              quality={92}
              sizes="(min-width: 1024px) and (max-resolution: 1.5dppx) 900px, (min-width: 1024px) 568px, (min-width: 640px) calc(112.5vw - 72px), calc(112.5vw - 45px)"
              className="object-cover object-center"
            />
          </div>
        </div>
        <Accordion defaultValue={[faqs[0].q]} className="border-y border-line">
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
