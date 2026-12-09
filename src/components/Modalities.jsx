// src/components/Modalities.jsx
import { Video, MapPin, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "../data/content";
import Reveal from "./Reveal";

export default function Modalities() {
  return (
    <section id="modalidades" className="py-20 md:py-24">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="rounded-3xl bg-[#ECE8DF] border border-[#8BA893]/35 p-8 sm:p-14 text-center">
            <span className="text-xs uppercase tracking-[0.2em] text-[#2E5A44] font-medium">
              ¿Cómo trabajamos?
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#2E5A44] mt-2">
              Elegí la modalidad que mejor se adapte a vos
            </h2>

            <div className="grid sm:grid-cols-2 gap-6 mt-10 text-left">
              <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#8BA893]/25">
                <div className="w-10 h-10 rounded-full bg-[#2E5A44]/10 flex items-center justify-center text-[#2E5A44] mb-4">
                  <Video size={20} />
                </div>
                <h3 className="font-serif text-2xl text-[#2E5A44]">Sesiones Online</h3>
                <p className="text-sm text-[#2C3530]/80 mt-2 leading-relaxed">
                  Por videollamada, estés donde estés. Un espacio cuidado e
                  íntimo desde la comodidad de tu hogar.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F6F4EE] border border-[#8BA893]/25">
                <div className="w-10 h-10 rounded-full bg-[#2E5A44]/10 flex items-center justify-center text-[#2E5A44] mb-4">
                  <MapPin size={20} />
                </div>
                <h3 className="font-serif text-2xl text-[#2E5A44]">
                  Presencial en Capilla del Monte
                </h3>
                <p className="text-sm text-[#2C3530]/80 mt-2 leading-relaxed">
                  Encuentros cara a cara en Córdoba, rodeados de la energía y
                  tranquilidad de las sierras.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <a
                href={getWhatsAppUrl(
                  "Hola Caro, me gustaría saber disponibilidad y valores de las sesiones."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#2E5A44] text-[#F6F4EE] font-medium text-sm hover:bg-[#1A352A] transition-colors shadow-sm"
              >
                <span>Escribime para más información</span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}