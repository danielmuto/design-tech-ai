import { ArrowUpRight, Star } from "lucide-react";
import { Section, Eyebrow } from "./Section";
import { Reveal } from "./Reveal";
import { whatsappUrl } from "@/lib/site";

export function GoogleReviewPlaque() {
  return (
    <Section id="plaquinhas-google" className="bg-deep py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
        <Reveal>
          <Eyebrow>Reputação digital · NFC + QR Code</Eyebrow>
          <div className="mt-6 flex gap-1 text-yellow-400" aria-hidden="true">
            {Array.from({length: 5}, (_, i) => <Star key={i} className="size-6 fill-current" />)}
          </div>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl">
            Mais avaliações. Mais confiança. Mais clientes. <span className="text-gradient-mint">Tudo com um toque.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-foreground/70">
            Facilite as avaliações no Google com nossas plaquinhas inteligentes NFC e QR Code. Fortaleça a reputação do seu negócio e destaque-se da concorrência.
          </p>
          <a href={whatsappUrl("Olá Daniel! Quero saber mais sobre a plaquinha de avaliações no Google.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-mint px-7 py-4 font-bold text-primary-foreground">
            Quero mais avaliações no Google <ArrowUpRight className="size-5 shrink-0" />
          </a>
        </Reveal>
        </div>
        <div className="order-1 lg:order-2">
        <Reveal delay={150}>
          <img
            src="/file_000000009da0820e906bbab72d3a387d.png"
            alt="Plaquinha de avaliações no Google com NFC e QR Code, cercada por estrelas douradas"
            className="mx-auto h-auto w-full max-w-xl object-contain"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
        </div>
      </div>
    </Section>
  );
}
