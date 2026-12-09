import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, getWhatsAppUrl } from "../data/content";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="propuestas" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#2E5A44] font-medium">
              Propuestas Integrativas
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2E5A44] mt-2">
              Acompañamientos para tu bienestar
            </h2>
            <p className="text-sm sm:text-base text-[#2C3530]/75 mt-4 leading-relaxed">
              Cada herramienta dialoga con las demás para ofrecerte una mirada
              integral: mente, emoción, cuerpo y sentido.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 100}>
              <div className="group h-full rounded-3xl bg-[#ECE8DF]/55 hover:bg-[#ECE8DF] border border-[#8BA893]/30 p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs uppercase tracking-widest text-[#2E5A44] bg-[#F6F4EE] px-3 py-1 rounded-full border border-[#8BA893]/30">
                    {service.tag}
                  </span>

                  <h3 className="font-serif text-3xl text-[#2E5A44] mt-5">
                    {service.title}
                  </h3>
                  <p className="font-serif italic text-lg text-[#2C3530]/75 mt-1">
                    {service.subtitle}
                  </p>

                  <p className="text-sm text-[#2C3530]/80 leading-relaxed mt-4">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-[#8BA893]/25 pt-5">
                    {service.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2C3530]/85"
                      >
                        <Check size={15} className="text-[#2E5A44] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#2E5A44] group-hover:translate-x-1 transition-transform"
                  >
                    <span>Consultar por esta propuesta</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}