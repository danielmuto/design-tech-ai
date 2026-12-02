import { ArrowUpRight, Star, Smartphone, QrCode } from "lucide-react";
import { Section, Eyebrow } from "./Section";
import { Reveal } from "./Reveal";
import { whatsappUrl } from "@/lib/site";

export function GoogleReviewPlaque() {
  return (
    <Section id="plaquinhas-google" className="bg-deep py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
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
        <Reveal delay={150}>
          <div className="rounded-3xl border border-line-dark p-6 sm:p-10">
            <div className="flex items-center justify-center gap-6 py-10 text-mint" aria-hidden="true"><Smartphone className="size-16" /><QrCode className="size-16" /></div>
            <h3 className="text-2xl font-bold text-foreground">Simples para seu cliente.</h3>
            <p className="mt-3 text-foreground/70">Aproxime um celular compatível com NFC ou escaneie o QR Code para abrir o perfil do estabelecimento e deixar uma avaliação.</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
