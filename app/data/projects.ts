import type { Lang, Localized } from "@/app/i18n/config";

export type Accomplishment = {
  value: string;
  label: Localized;
};

export type CategoryKey = "campaigns" | "video" | "ux" | "design";

export const categoryLabels: Record<CategoryKey, Localized> = {
  campaigns: { en: "Marketing Campaigns", es: "Campañas de marketing" },
  video: { en: "Video Editing", es: "Edición de video" },
  ux: { en: "UX/SEO", es: "UX/SEO" },
  design: { en: "Graphic Design", es: "Diseño gráfico" },
};

export type Project = {
  id: string;
  name: string;
  client: string;
  category: CategoryKey;
  logo?: string;
  images: string[];
  // Short summary used on the home page "Featured work" section
  teaser?: Localized;
  whatWeDid: Localized;
  howWeDidIt: {
    paragraph: Localized;
    bullets: Localized<string[]>;
  };
  outcome: Accomplishment[];
  // Optional: leave out to hide the "View project" button (e.g. for private clients)
  projectUrl?: string;
};

export const projects: Project[] = [
  {
    id: "honor-their-memory",
    name: "- Honor Their Memory",
    client: "FamilySearch",
    category: "campaigns",
    logo: "/FamilySearchLogo.png",
    images: ["/honorTheirMemory.png", "/MSR2.png", "/MSR4.png"],
    teaser: {
      en: "A multi-channel campaign inviting Latin America to honor their ancestors.",
      es: "Una campaña multicanal que invitó a Latinoamérica a honrar a sus antepasados.",
    },
    whatWeDid: {
      en: "“Honor Their Memory” is an annual FamilySearch campaign that invites people across Latin America to honor their ancestors by discovering and preserving their family history.",
      es: "“Honra su memoria” es una campaña anual de FamilySearch que invita a personas de toda Latinoamérica a honrar a sus antepasados descubriendo y preservando su historia familiar.",
    },
    howWeDidIt: {
      paragraph: {
        en: "We led the multi-channel campaign end to end, from strategy to execution.",
        es: "Lideramos la campaña multicanal de principio a fin, desde la estrategia hasta la ejecución.",
      },
      bullets: {
        en: [
          "Social media content strategy",
          "Planning of the live streaming event",
          "UX strategy for the landing page",
          "SEO optimization for blog articles",
        ],
        es: [
          "Estrategia de contenido para redes sociales",
          "Planeación del evento en vivo (streaming)",
          "Estrategia UX para la landing page",
          "Optimización SEO de artículos de blog",
        ],
      },
    },
    outcome: [
      { value: "244K", label: { en: "Visitors", es: "Visitantes" } },
      {
        value: "110K",
        label: { en: "Names added to FamilySearch", es: "Nombres agregados a FamilySearch" },
      },
      { value: "10K", label: { en: "New accounts", es: "Cuentas nuevas" } },
      { value: "18K", label: { en: "Streaming viewers", es: "Espectadores del streaming" } },
      { value: "3.9K", label: { en: "New followers", es: "Nuevos seguidores" } },
    ],
    projectUrl: "https://www.familysearch.org/en/latam/honor-their-memory",
  },
  {
    id: "worlds-game",
    name: "- The World's Game",
    client: "FamilySearch",
    category: "campaigns",
    logo: "/FamilySearchLogo.png",
    images: ["/worldcup3.png", "/worldcup4.png", "/worldcup7.png"],
    teaser: {
      en: "A World Cup campaign connecting soccer fans with their family history.",
      es: "Una campaña mundialista que conectó a los aficionados al fútbol con su historia familiar.",
    },
    whatWeDid: {
      en: "A World Cup-themed campaign inviting people to combine their love of soccer with a journey through their own family history — including the chance to discover whether they were related to a famous soccer player.",
      es: "Una campaña con temática del Mundial que invitó a las personas a unir su pasión por el fútbol con un recorrido por su propia historia familiar, incluida la posibilidad de descubrir si estaban emparentadas con un futbolista famoso.",
    },
    howWeDidIt: {
      paragraph: {
        en: "We led the multi-channel campaign end to end, from strategy to execution.",
        es: "Lideramos la campaña multicanal de principio a fin, desde la estrategia hasta la ejecución.",
      },
      bullets: {
        en: [
          "Social media marketing campaign across Instagram, Facebook, and YouTube",
          "Live streaming events",
          "Field interviews for social media content",
          "Creative concept development for designs",
          "Content calendar planning",
        ],
        es: [
          "Campaña de marketing en redes sociales en Instagram, Facebook y YouTube",
          "Eventos en vivo (streaming)",
          "Entrevistas en campo para contenido de redes sociales",
          "Desarrollo del concepto creativo para los diseños",
          "Planeación del calendario de contenido",
        ],
      },
    },
    outcome: [
      { value: "269K", label: { en: "Unique visitors", es: "Visitantes únicos" } },
      {
        value: "188K",
        label: { en: "Names added to FamilySearch", es: "Nombres agregados a FamilySearch" },
      },
      { value: "39K", label: { en: "New accounts", es: "Cuentas nuevas" } },
      {
        value: "23.8K",
        label: { en: "Social media visitors", es: "Visitantes desde redes sociales" },
      },
    ],
    projectUrl: "https://www.familysearch.org/en/campaign/my-team",
  },
  {
    id: "allegro-by-alo",
    name: "Allegro by Alo - More, more, more...",
    client: "Allegro by Alo",
    category: "video",
    images: ["/mmm1.png", "/mmm2.png", "/mmm3.png"],
    teaser: {
      en: "A short video about a society that always wants more. Its storytelling and editing won a Distinction at the 2026 Communicator Awards — and became a launchpad for the brand.",
      es: "Un video sobre una sociedad que siempre quiere más. Su narrativa y su edición ganaron una Distinción en los Communicator Awards 2026, y se convirtieron en el impulso de la marca.",
    },
    whatWeDid: {
      en: "We created a video people could genuinely connect with — capturing a society that always wants more, and never seems satisfied. The video's storytelling and unique editing earned it a win at the 2026 Communicator Awards, in the General Social Media – Arts, Culture & Entertainment category. That success became a launchpad for Allegro by Alo, which is now growing and building new collaborations.",
      es: "Creamos un video con el que la gente pudiera conectar de verdad, retratando a una sociedad que siempre quiere más y nunca parece estar satisfecha. Su narrativa y su edición única le valieron un premio en los Communicator Awards 2026, en la categoría General Social Media – Arts, Culture & Entertainment. Ese éxito se convirtió en el impulso de Allegro by Alo, que hoy sigue creciendo y construyendo nuevas colaboraciones.",
    },
    howWeDidIt: {
      paragraph: {
        en: "We built a content strategy grounded in storytelling, then handled every stage of production.",
        es: "Construimos una estrategia de contenido basada en la narrativa y nos encargamos de cada etapa de la producción.",
      },
      bullets: {
        en: [
          "Strong storytelling development from concept to execution",
          "Editing style aligned with the brand's identity",
          "High-quality filming with custom shots built for the format",
          "Strategic pacing to maximize watch time and engagement",
          "Sound design and music selection tailored to the narrative",
        ],
        es: [
          "Desarrollo de una narrativa sólida, del concepto a la ejecución",
          "Estilo de edición alineado con la identidad de la marca",
          "Grabación de alta calidad con tomas pensadas para el formato",
          "Ritmo estratégico para maximizar el tiempo de visualización y la interacción",
          "Diseño sonoro y selección musical a la medida de la historia",
        ],
      },
    },
    outcome: [
      { value: "4.5M", label: { en: "Views", es: "Vistas" } },
      { value: "359K", label: { en: "Likes", es: "Me gusta" } },
      { value: "61K", label: { en: "Shares/reposts", es: "Veces compartido" } },
      { value: "30K", label: { en: "New followers", es: "Nuevos seguidores" } },
    ],
    projectUrl: "https://www.instagram.com/allegrobyalo/",
  },
  {
    id: "social-video",
    name: "Video Editing",
    client: "Social Media Content",
    category: "video",
    images: ["/social-video1.png", "/social-video2.png", "/social-video3.png"],
    teaser: {
      en: "Ongoing reel editing that grew followers, views, and community engagement.",
      es: "Edición continua de reels que aumentó seguidores, vistas e interacción con la comunidad.",
    },
    whatWeDid: {
      en: "Handle ongoing social media content editing for an interior design brand, with a focus on Instagram, while staying true to its brand identity. Every video is edited in line with current industry trends and the most modern formats in the market. Since we started, we've seen a steady increase in followers and content views, along with stronger community engagement and a more clearly established brand identity.",
      es: "Nos encargamos de la edición continua del contenido de redes sociales de una marca de diseño de interiores, con enfoque en Instagram y siempre fieles a la identidad de su marca. Cada video se edita según las tendencias actuales de la industria y los formatos más modernos del mercado. Desde que empezamos, hemos visto un crecimiento constante en seguidores y vistas, junto con una comunidad más activa y una identidad de marca mejor definida.",
    },
    howWeDidIt: {
      paragraph: { en: "", es: "" },
      bullets: {
        en: [
          "Reel-format video editing",
          "Editing style aligned with current trends and the brand's identity",
          "Color correction to keep visual consistency with the brand",
          "Multiple reel formats: short, medium, and long-form",
          "Consistent content publishing schedule",
          "Ongoing trend research to keep content relevant and timely",
        ],
        es: [
          "Edición de video en formato reel",
          "Estilo de edición alineado con las tendencias y la identidad de la marca",
          "Corrección de color para mantener la coherencia visual de la marca",
          "Reels en varios formatos: cortos, medianos y largos",
          "Calendario de publicación constante",
          "Investigación continua de tendencias para mantener el contenido vigente",
        ],
      },
    },
    outcome: [
      {
        value: "92.7K",
        label: { en: "Views on top-performing reel", es: "Vistas en el reel con mejor desempeño" },
      },
      { value: "1,847", label: { en: "Likes", es: "Me gusta" } },
      { value: "387", label: { en: "Shares", es: "Veces compartido" } },
      { value: "10K", label: { en: "New followers", es: "Nuevos seguidores" } },
    ],
  },
  {
    id: "honor-their-memory-ux",
    name: "- Honor Their Memory",
    client: "FamilySearch",
    category: "ux",
    logo: "/FamilySearchLogo.png",
    images: ["/honorTheirMemory.png", "/MSR2.png", "/MSR3.png"],
    whatWeDid: {
      en: "Designed the campaign's visual identity from the ground up — selecting the color palette and signature visual elements that would define it. We designed the landing pages where people could learn more about their ancestors, connecting the experience to seasonal traditions like Día de los Muertos, and ultimately guiding visitors toward FamilySearch's core services: finding ancestors and preserving photos and memories digitally, for free, forever.",
      es: "Diseñamos desde cero la identidad visual de la campaña, eligiendo la paleta de colores y los elementos visuales que la definirían. Diseñamos las landing pages donde las personas podían conocer más sobre sus antepasados, conectando la experiencia con tradiciones como el Día de Muertos y guiando a los visitantes hacia los servicios principales de FamilySearch: encontrar a sus antepasados y preservar fotos y recuerdos de forma digital, gratis y para siempre.",
    },
    howWeDidIt: {
      paragraph: {
        en: "We managed the client's day-to-day social media presence to build stronger visibility.",
        es: "Gestionamos día a día la presencia del cliente en redes sociales para darle mayor visibilidad.",
      },
      bullets: {
        en: [
          "Designed a user-friendly, intuitive, and modern landing page",
          "Selected a color palette that stayed consistent with the brand",
          "SEO optimization for blog articles",
          "Mobile-responsive design to ensure a seamless experience across devices",
        ],
        es: [
          "Diseño de una landing page moderna, intuitiva y fácil de usar",
          "Selección de una paleta de colores coherente con la marca",
          "Optimización SEO de artículos de blog",
          "Diseño responsive para una experiencia fluida en cualquier dispositivo",
        ],
      },
    },
    outcome: [
      { value: "244K", label: { en: "visitors", es: "visitantes" } },
      { value: "110K", label: { en: "names added to the tree", es: "nombres agregados al árbol" } },
      { value: "10K", label: { en: "new accounts created", es: "cuentas nuevas" } },
    ],
    projectUrl: "https://www.familysearch.org/en/latam/honor-their-memory",
  },
  {
    id: "av-precision",
    name: "AV Precision - Manufacturing",
    client: "AV Precision",
    category: "design",
    images: ["/AV1.png", "/AV2.png", "/AV3.png"],
    whatWeDid: {
      en: "AV Precision had never run advertising campaigns before, so we designed and created their advertising materials from scratch, giving them a cohesive brand identity for the first time. These assets were used across their website, print ads, email marketing, and social media.",
      es: "AV Precision nunca había hecho campañas publicitarias, así que diseñamos y creamos sus materiales desde cero, dándole por primera vez una identidad de marca coherente. Estas piezas se usaron en su sitio web, anuncios impresos, email marketing y redes sociales.",
    },
    howWeDidIt: {
      paragraph: { en: "", es: "" },
      bullets: {
        en: [
          "Product photography sessions",
          "Applied the brand's color palette consistently across every asset",
          "Design production using Adobe Illustrator and Canva",
          "Content publishing across social media platforms and the website",
        ],
        es: [
          "Sesiones de fotografía de producto",
          "Uso coherente de la paleta de colores de la marca en cada pieza",
          "Producción de diseño con Adobe Illustrator y Canva",
          "Publicación de contenido en redes sociales y en el sitio web",
        ],
      },
    },
    outcome: [
      {
        value: "↑",
        label: {
          en: "Increased interest from potential customers",
          es: "Mayor interés de clientes potenciales",
        },
      },
      {
        value: "↑",
        label: {
          en: "Growing interest in career opportunities at the company",
          es: "Más interés en las oportunidades de empleo de la empresa",
        },
      },
      {
        value: "✓",
        label: {
          en: "Stronger brand consistency across all materials",
          es: "Mayor coherencia de marca en todos los materiales",
        },
      },
    ],
    projectUrl: "https://www.avprecisionmfg.com/",
  },
  {
    id: "new-age-dental",
    name: "New Age Dental Clinic",
    client: "New Age Dental",
    category: "design",
    images: ["/NAge1.png", "/NAge2.png", "/NAge3.png"],
    whatWeDid: {
      en: "We created professional email signatures for the entire team, along with a series of social media posts highlighting the practice's dental products, services, and doctors. Every piece was designed to stay true to NewAge Dental's brand colors and typography, creating a consistent and polished presence across every touchpoint.",
      es: "Creamos firmas de correo profesionales para todo el equipo, junto con una serie de publicaciones para redes sociales que destacan los productos, servicios y doctores de la clínica. Cada pieza respetó los colores y la tipografía de NewAge Dental, logrando una presencia coherente y cuidada en cada punto de contacto.",
    },
    howWeDidIt: {
      paragraph: { en: "", es: "" },
      bullets: {
        en: [
          "Custom email signature design",
          "Social media post creation using the brand's typography and color palette",
          "Design production using Photoshop, Illustrator, and Canva",
          "Consistent visual branding across doctor and service highlights",
          "Content tailored to showcase dental products and treatments",
        ],
        es: [
          "Diseño de firmas de correo personalizadas",
          "Publicaciones para redes sociales con la tipografía y la paleta de la marca",
          "Producción de diseño con Photoshop, Illustrator y Canva",
          "Identidad visual coherente en las publicaciones de doctores y servicios",
          "Contenido pensado para mostrar productos y tratamientos dentales",
        ],
      },
    },
    outcome: [
      {
        value: "↑",
        label: { en: "Increased social media followers", es: "Más seguidores en redes sociales" },
      },
      { value: "↑", label: { en: "Stronger customer loyalty", es: "Mayor lealtad de los clientes" } },
      {
        value: "↑",
        label: { en: "Improved Google search rankings", es: "Mejor posicionamiento en Google" },
      },
    ],
    projectUrl: "",
  },
];

export function getProject(id: string) {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

// A project with every text field resolved to one language
export type LocalizedProject = Omit<
  Project,
  "teaser" | "whatWeDid" | "howWeDidIt" | "outcome"
> & {
  teaser?: string;
  whatWeDid: string;
  howWeDidIt: { paragraph: string; bullets: string[] };
  outcome: { value: string; label: string }[];
};

export function localizeProject(project: Project, lang: Lang): LocalizedProject {
  return {
    ...project,
    teaser: project.teaser?.[lang],
    whatWeDid: project.whatWeDid[lang],
    howWeDidIt: {
      paragraph: project.howWeDidIt.paragraph[lang],
      bullets: project.howWeDidIt.bullets[lang],
    },
    outcome: project.outcome.map((o) => ({ value: o.value, label: o.label[lang] })),
  };
}
