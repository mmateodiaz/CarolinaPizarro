import { REFLECTION_QUESTIONS } from "../data/content";
import Reveal from "./Reveal";

export default function Reflections() {
  return (
    <section className="py-16 bg-[#ECE8DF]/70 border-y border-[#8BA893]/20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#2E5A44] font-medium">
              Un espacio para vos
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2E5A44] mt-2">
              ¿En qué momento de tu proceso te encontrás hoy?
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REFLECTION_QUESTIONS.map((item, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="h-full p-6 rounded-2xl bg-[#F6F4EE] border border-[#8BA893]/25 flex flex-col justify-between">
                <h3 className="font-serif italic text-2xl text-[#2E5A44] mb-3">
                  {item.question}
                </h3>
                <p className="text-sm text-[#2C3530]/80 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}