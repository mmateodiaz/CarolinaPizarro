import { ArrowUpRight, Sparkles, MapPin } from "lucide-react";
import { getWhatsAppUrl } from "../data/content";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Detalles orgánicos difuminados de fondo */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#8BA893]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#C29B61]/10 blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7 space-y-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECE8DF] border border-[#8BA893]/30 text-xs tracking-wide text-[#2E5A44]">
              <Sparkles size={14} className="text-[#C29B61]" />
              <span>Co-creando un mundo con sentido</span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.12] text-[#2E5A44] font-normal">
              Si sentís que algo está pidiendo{" "}
              <span className="italic font-semibold">transformación</span>, te
              acompaño a mirar más allá de lo evidente.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-base sm:text-lg text-[#2C3530]/80 leading-relaxed max-w-xl">
              Soy <strong>Carolina Pizarro</strong>, Coach Ontológico Profesional,
              Guía en Tarot Evolutivo y Meditación. Un espacio integrativo para
              ganar claridad, tomar decisiones conscientes y habitar tu presente.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  "Hola Caro, vengo desde tu web y me gustaría consultar por una sesión."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2E5A44] text-[#F6F4EE] font-medium text-sm hover:bg-[#1A352A] transition-all shadow-sm"
              >
                Iniciar conversación
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#propuestas"
                className="px-6 py-3.5 rounded-full border border-[#2E5A44]/30 text-[#2E5A44] font-medium text-sm hover:bg-[#ECE8DF] transition-colors"
              >
                Explorar propuestas
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="pt-4 flex items-center gap-2 text-xs text-[#2C3530]/70">
              <MapPin size={15} className="text-[#2E5A44]" />
              <span>Sesiones individuales Online y Presenciales en Capilla del Monte, Córdoba</span>
            </div>
          </Reveal>
        </div>

        {/* Marco editorial para foto de Carolina + hojas botánicas */}
        <div className="md:col-span-5">
          <Reveal delay={200}>
            <div className="relative mx-auto max-w-sm">
              <div className="aspect-[4/5] rounded-t-full rounded-b-3xl overflow-hidden border-4 border-[#ECE8DF] shadow-lg bg-[#ECE8DF]">
                {/* Reemplazar src por la foto de perfil/sesión en /public/caro-hero.jpg */}
                <img
                  src="/caro-hero.jpg"
                  alt="Carolina Pizarro - Coach Ontológico y Tarot Evolutivo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#2E5A44]/70">
                  <span className="font-serif italic text-2xl mb-2">Carolina Pizarro</span>
                  <span className="text-xs">Colocar foto en public/caro-hero.jpg</span>
                </div>
              </div>

              {/* Tarjeta flotante sutil */}
              <div className="absolute -bottom-5 -left-4 bg-[#F6F4EE] border border-[#8BA893]/40 rounded-2xl px-5 py-3.5 shadow-md">
                <p className="font-serif italic text-lg text-[#2E5A44] leading-tight">
                  “Accionar desde quien elegís ser”
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}