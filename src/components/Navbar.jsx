import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CONTACT_INFO, getWhatsAppUrl } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Propuestas", href: "#propuestas" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Modalidades", href: "#modalidades" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F6F4EE]/90 backdrop-blur-md border-b border-[#8BA893]/25">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex flex-col">
          <span className="font-serif text-2xl font-semibold tracking-wide text-[#2E5A44]">
            {CONTACT_INFO.name}
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#2C3530]/65">
            Coaching & Tarot Evolutivo
          </span>
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#2C3530]/80 hover:text-[#2E5A44] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={getWhatsAppUrl("Hola Caro, me gustaría coordinar una primera conversación.")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#2E5A44] text-[#F6F4EE] text-sm font-medium hover:bg-[#1A352A] transition-colors"
          >
            Agendar sesión
          </a>
        </nav>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[#2E5A44]"
          aria-label="Abrir menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#F6F4EE] border-b border-[#8BA893]/25 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base text-[#2C3530] py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href={getWhatsAppUrl("Hola Caro, me gustaría coordinar una primera conversación.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center px-5 py-3 rounded-full bg-[#2E5A44] text-[#F6F4EE] text-sm font-medium"
          >
            Escribir por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}