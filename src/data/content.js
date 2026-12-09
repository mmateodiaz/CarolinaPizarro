export const CONTACT_INFO = {
  name: "Carolina Pizarro",
  brand: "Caro Samsara",
  instagram: "https://www.instagram.com/carosamsara7/",
  whatsappNumber: "5493516577073",
  location: "Capilla del Monte, Córdoba",
};

export const getWhatsAppUrl = (customMessage) => {
  const text = encodeURIComponent(customMessage);
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${text}`;
};

export const REFLECTION_QUESTIONS = [
  {
    question: "¿Sentís que no avanzás?",
    answer: "El coaching te acompaña a dar el primer paso con claridad y propósito.",
  },
  {
    question: "¿Te cuesta tomar decisiones?",
    answer: "Abrimos un espacio de escucha para ordenar prioridades y elegir desde vos.",
  },
  {
    question: "¿Querés mejorar tus vínculos?",
    answer: "Aprendé a escuchar y comunicarte desde una perspectiva más consciente.",
  },
  {
    question: "¿Buscás un cambio en tu vida?",
    answer: "Diseñamos juntos un proceso para rediseñarte y accionar en coherencia.",
  },
];

export const SERVICES = [
  {
    id: "coaching",
    tag: "Proceso 1 a 1",
    title: "Coaching Ontológico",
    subtitle: "Claridad, cambio y bienestar personal",
    description:
      "Un espacio conversacional basado en la escucha y el respeto. Te acompaño a observar tus interpretaciones, rediseñar creencias limitantes y accionar desde quien verdaderamente elegís ser.",
    highlights: ["Sesiones individuales", "Enfoque práctico y humano", "Online o presencial"],
    whatsappMessage:
      "Hola Caro, me gustaría recibir más información sobre las sesiones de Coaching Ontológico.",
  },
  {
    id: "tarot",
    tag: "Autoconocimiento",
    title: "Tarot Evolutivo",
    subtitle: "Mirar más allá de lo evidente",
    description:
      "Lecturas orientadas a tu evolución personal y toma de conciencia. Integramos el lenguaje simbólico de los arcanos con distinciones de desarrollo personal para comprender tu presente.",
    highlights: ["Lectura terapéutica y evolutiva", "Sin enfoque predictivo rígido", "Integrado con coaching"],
    whatsappMessage:
      "Hola Caro, quisiera consultar por una lectura de Tarot Evolutivo.",
  },
  {
    id: "meditacion",
    tag: "Presencia y Calma",
    title: "Guía de Meditación",
    subtitle: "Volver al centro y habitar el presente",
    description:
      "Encuentros guiados para aquietar la mente, conectar con la respiración y cultivar un estado de calma interna sostenible en lo cotidiano.",
    highlights: ["Prácticas guiadas", "Para todos los niveles", "Herramientas para el día a día"],
    whatsappMessage:
      "Hola Caro, me interesa conocer más sobre los espacios de Meditación.",
  },
  {
    id: "retiros",
    tag: "Experiencia Inmersiva",
    title: "Retiros & Encuentros",
    subtitle: "Encuentro Interior en la naturaleza",
    description:
      "Jornadas y retiros grupales diseñados para pausar la rutina, compartir en comunidad y profundizar en tu proceso personal en entornos naturales.",
    highlights: ["Propuestas integrativas", "Grupos reducidos", "En Capilla del Monte y sierras"],
    whatsappMessage:
      "Hola Caro, me gustaría saber cuándo es el próximo Retiro o encuentro grupal.",
  },
];