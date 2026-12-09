import { Award, Compass, HeartHandshake } from "lucide-react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="sobre-mi" className="py-20 bg-[#2E5A44] text-[#F6F4EE]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5">
          <Reveal>
            <div className="aspect-square rounded-3xl overflow-hidden border border-[#8BA893]/40 bg-[#1A352A]">
              {/* Reemplazar con foto de Carolina meditando o en las sierras */}
              <img
                src="/caro-sobre-mi.jpg"
                alt="Carolina Pizarro"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="w-full h-full flex items-center justify-center p-8 text-center text-[#F6F4EE]/70 text-sm">
                Foto de Carolina (public/caro-sobre-mi.jpg)
              </div>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7 space-y-6">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.2em] text-[#8BA893]">
              Sobre mí
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl mt-2 leading-tight">
              Acompañar desde la escucha, el respeto y la conciencia.
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-[#F6F4EE]/85 leading-relaxed text-sm sm:text-base">
              Soy <strong>Carolina Pizarro</strong>. Mi propósito es acompañar a
              personas que buscan claridad, transformación y bienestar personal.
              Integro la estructura y el poder conversacional del{" "}
              <strong>Coaching Ontológico</strong> con la profundidad simbólica del{" "}
              <strong>Tarot Evolutivo</strong> y la calma de la{" "}
              <strong>Meditación</strong>.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="grid sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#1A352A]/70 border border-[#8BA893]/25">
                <Award size={20} className="text-[#C29B61] mb-2" />
                <h3 className="font-serif text-lg">Certificación</h3>
                <p className="text-xs text-[#F6F4EE]/75 mt-1">
                  Coach Ontológico Profesional con aval internacional.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#1A352A]/70 border border-[#8BA893]/25">
                <Compass size={20} className="text-[#C29B61] mb-2" />
                <h3 className="font-serif text-lg">Mirada Evolutiva</h3>
                <p className="text-xs text-[#F6F4EE]/75 mt-1">
                  Herramientas simbólicas al servicio de tu autoconocimiento.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#1A352A]/70 border border-[#8BA893]/25">
                <HeartHandshake size={20} className="text-[#C29B61] mb-2" />
                <h3 className="font-serif text-lg">Cercanía</h3>
                <p className="text-xs text-[#F6F4EE]/75 mt-1">
                  Procesos humanos, sin recetas mágicas y a tu propio ritmo.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}