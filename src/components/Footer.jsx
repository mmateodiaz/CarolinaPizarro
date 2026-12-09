import { ExternalLink, MessageCircle } from "lucide-react";
import { CONTACT_INFO, getWhatsAppUrl } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-[#1A352A] text-[#F6F4EE]/80 py-12 border-t border-[#8BA893]/20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-serif text-2xl text-[#F6F4EE]">{CONTACT_INFO.name}</p>
          <p className="text-xs text-[#F6F4EE]/60 mt-1">
            Coach Ontológico Profesional · Tarot Evolutivo · Meditación
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={CONTACT_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8BA893]/30 text-xs hover:bg-[#2E5A44] transition-colors"
          >
            <span>@carosamsara7</span>
            <ExternalLink size={14} />
          </a>
          <a
            href={getWhatsAppUrl("Hola Caro, te contacto desde tu página web.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2E5A44] text-[#F6F4EE] text-xs hover:bg-[#8BA893] hover:text-[#1A352A] transition-colors"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
}