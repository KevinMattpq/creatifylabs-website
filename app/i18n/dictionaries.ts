// All interface copy for the site, in English and Spanish.
// Project case studies live in app/data/projects.ts, testimonials in app/data/testimonials.ts.

const en = {
  nav: {
    services: "Services",
    about: "About us",
    portfolio: "Portfolio",
    contact: "Contact Us",
    toggleMenu: "Toggle menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Creative marketing studio · English & Spanish",
    headline: { before: "Stories that", highlight: "move", after: "people." },
    tagline: "Helping companies grow their business.",
    body: "Marketing campaigns, social media, design, and web development that drive real results.",
    cta: "Let's talk!",
    secondaryCta: "See our work",
  },
  stats: [
    { value: "40K+", label: "Followers" },
    { value: "4.5M+", label: "Views" },
    { value: "6M+", label: "Campaign reach" },
    { value: "2026", label: "Communicator Awards" },
    { value: "EN / ES", label: "Bilingual team" },
  ],
  work: {
    label: "Featured work",
    title: "Real work. Real numbers.",
    viewAll: "See the full portfolio",
    awardBadge: "Communicator Awards 2026 · Distinction",
    more: "More case studies",
  },
  about: {
    label: "About us",
    statement: {
      before: "We are a team of experts in",
      highlight: "digital marketing.",
      after:
        "Our mission is to empower businesses with effective strategies that boost online presence.",
    },
    body: "We believe in transparency, results-driven strategies, and long-term success. We stay ahead of trends, leveraging the latest tools and best practice.",
    award: {
      eyebrow: "Communicator Awards 2026",
      title: "Distinction Winner",
      body: "Our CEO was recognized by the 2026 Communicator Awards in the General Social Media — Arts, Culture & Entertainment category, for creative content work with Allegro by Alo.",
      presenter:
        "Award presented by the Academy of Interactive & Visual Arts, honoring excellence in communication and creative storytelling worldwide.",
      photoAlt: "Creatify Labs CEO",
      logoAlt: "The Communicator Awards",
    },
  },
  services: {
    label: "Our services",
    title: "Everything your brand needs to grow.",
    cta: "See our portfolio",
    items: {
      campaigns: {
        title: "Marketing Campaigns",
        description:
          "Strategic campaigns designed to reach the right audience and drive measurable results.",
      },
      social: {
        title: "Social Media Strategy",
        description:
          "Grow your presence with content and strategies tailored to each platform.",
      },
      design: {
        title: "Graphic Design",
        description: "Bold, on-brand visuals that make your business stand out.",
      },
      video: {
        title: "Video Editing",
        description:
          "Engaging video content built to capture attention and boost engagement.",
      },
      web: {
        title: "Web Development",
        description:
          "Fast, modern websites built to convert visitors into customers.",
      },
      apps: {
        title: "App Development",
        description:
          "Custom mobile and web apps built around your business needs.",
      },
    },
  },
  why: {
    label: "Why choose us",
    reasons: [
      "Experience working across different cultures and audiences, in both English and Spanish",
      "Personalized plans and campaigns based on each business's unique needs",
      "Proven track record of success and client satisfaction",
    ],
  },
  testimonials: {
    label: "What our clients say",
  },
  contact: {
    label: "Get in touch",
    title:
      "Let us be your trusted partner in navigating the world of marketing and technology",
    firstName: "First name *",
    lastName: "Last name *",
    email: "Email *",
    phone: "Phone (optional)",
    service: "Service you are looking for:",
    servicePlaceholder: "Select a service",
    serviceOptions: {
      campaign: "Marketing campaign",
      social: "Social media strategy",
      design: "Graphic design",
      video: "Video editing",
      web: "Web development",
      app: "App development",
      unsure: "I do not know yet",
    },
    message: "Message",
    submit: "Submit",
    sending: "Sending...",
    success: "Thanks! We'll get back to you soon.",
    error: "Something went wrong. Please try again.",
  },
  portfolio: {
    label: "Portfolio",
    title: "Our Work",
    whatWeDid: "What we did",
    how: "How we did it",
    outcomes: "Outcomes",
    viewProject: "View Project",
    previewAlt: "preview",
    logoAlt: "logo",
  },
};

export type Dictionary = typeof en;

const es: Dictionary = {
  nav: {
    services: "Servicios",
    about: "Nosotros",
    portfolio: "Portafolio",
    contact: "Contáctanos",
    toggleMenu: "Abrir menú",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Estudio de marketing creativo · Inglés y español",
    headline: { before: "Historias que", highlight: "mueven", after: "a la gente." },
    tagline: "Ayudamos a las empresas a hacer crecer su negocio.",
    body: "Campañas de marketing, redes sociales, diseño y desarrollo web que generan resultados reales.",
    cta: "¡Hablemos!",
    secondaryCta: "Ver nuestro trabajo",
  },
  stats: [
    { value: "40K+", label: "Seguidores" },
    { value: "4.5M+", label: "Vistas" },
    { value: "6M+", label: "Alcance en campañas" },
    { value: "2026", label: "Communicator Awards" },
    { value: "EN / ES", label: "Equipo bilingüe" },
  ],
  work: {
    label: "Trabajo destacado",
    title: "Trabajo real. Números reales.",
    viewAll: "Ver todo el portafolio",
    awardBadge: "Communicator Awards 2026 · Distinción",
    more: "Más casos de éxito",
  },
  about: {
    label: "Nosotros",
    statement: {
      before: "Somos un equipo de expertos en",
      highlight: "marketing digital.",
      after:
        "Nuestra misión es impulsar a las empresas con estrategias efectivas que fortalezcan su presencia en línea.",
    },
    body: "Creemos en la transparencia, en las estrategias orientadas a resultados y en el éxito a largo plazo. Nos mantenemos a la vanguardia de las tendencias, aprovechando las herramientas más recientes y las mejores prácticas.",
    award: {
      eyebrow: "Communicator Awards 2026",
      title: "Premio de Distinción",
      body: "Los Communicator Awards 2026 reconocieron a la dirección de Creatify Labs en la categoría General Social Media — Arts, Culture & Entertainment, por su trabajo de contenido creativo con Allegro by Alo.",
      presenter:
        "Premio otorgado por la Academy of Interactive & Visual Arts, que reconoce la excelencia en comunicación y narrativa creativa en todo el mundo.",
      photoAlt: "CEO de Creatify Labs",
      logoAlt: "The Communicator Awards",
    },
  },
  services: {
    label: "Nuestros servicios",
    title: "Todo lo que tu marca necesita para crecer.",
    cta: "Ver nuestro portafolio",
    items: {
      campaigns: {
        title: "Campañas de marketing",
        description:
          "Campañas estratégicas diseñadas para llegar a la audiencia correcta y generar resultados medibles.",
      },
      social: {
        title: "Estrategia de redes sociales",
        description:
          "Haz crecer tu presencia con contenido y estrategias adaptadas a cada plataforma.",
      },
      design: {
        title: "Diseño gráfico",
        description:
          "Visuales audaces y fieles a tu marca que hacen que tu negocio destaque.",
      },
      video: {
        title: "Edición de video",
        description:
          "Videos atractivos, creados para captar la atención y aumentar la interacción.",
      },
      web: {
        title: "Desarrollo web",
        description:
          "Sitios web rápidos y modernos, creados para convertir visitantes en clientes.",
      },
      apps: {
        title: "Desarrollo de apps",
        description:
          "Apps móviles y web a la medida de las necesidades de tu negocio.",
      },
    },
  },
  why: {
    label: "¿Por qué elegirnos?",
    reasons: [
      "Experiencia trabajando con distintas culturas y audiencias, en inglés y en español",
      "Planes y campañas personalizados según las necesidades únicas de cada negocio",
      "Un historial comprobado de éxito y satisfacción de nuestros clientes",
    ],
  },
  testimonials: {
    label: "Lo que dicen nuestros clientes",
  },
  contact: {
    label: "Contáctanos",
    title:
      "Déjanos ser tu aliado de confianza en el mundo del marketing y la tecnología",
    firstName: "Nombre *",
    lastName: "Apellido *",
    email: "Correo electrónico *",
    phone: "Teléfono (opcional)",
    service: "¿Qué servicio estás buscando?",
    servicePlaceholder: "Selecciona un servicio",
    serviceOptions: {
      campaign: "Campaña de marketing",
      social: "Estrategia de redes sociales",
      design: "Diseño gráfico",
      video: "Edición de video",
      web: "Desarrollo web",
      app: "Desarrollo de apps",
      unsure: "Todavía no lo sé",
    },
    message: "Mensaje",
    submit: "Enviar",
    sending: "Enviando...",
    success: "¡Gracias! Te responderemos pronto.",
    error: "Algo salió mal. Inténtalo de nuevo.",
  },
  portfolio: {
    label: "Portafolio",
    title: "Nuestro trabajo",
    whatWeDid: "Lo que hicimos",
    how: "Cómo lo hicimos",
    outcomes: "Resultados",
    viewProject: "Ver proyecto",
    previewAlt: "vista previa",
    logoAlt: "logo",
  },
};

export const dictionaries = { en, es };
