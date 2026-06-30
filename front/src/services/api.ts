export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  category: "Acessibilidade" | "Games" | "Web" | "Outros";
  accessibilityFeatures: string[];
  imageUrl: string;
}

export interface LiveScheduleItem {
  id: string;
  dayOfWeek: string;
  time: string;
  platform: string;
  url: string;
  topic: string;
}

export interface MediaContentItem {
  id: string;
  title: string;
  date: string;
  url: string;
  durationOrDetail?: string;
}

export interface PlatformContent {
  platform: string;
  icon: string;
  items: MediaContentItem[];
}

export interface LiveStatus {
  isLive: boolean;
  liveUrl?: string;
  title?: string;
  game?: string;
  platform?: "Twitch" | "YouTube";
}

// Mock Database
const projects: Project[] = [
  {
    id: "1",
    title: "NoHands Input Library",
    slug: "nohands-input-library",
    summary: "Biblioteca TypeScript/React para mapeamento de controle ocular e sopro/sucção (sip-and-puff) em jogos web.",
    description: "Uma biblioteca de acessibilidade criada para facilitar a integração de dispositivos de entrada assistiva em jogos baseados em navegador. Desenvolvida em TypeScript puro, ela mapeia entradas de rastreadores oculares (eye tracking) e botões de sopro e sucção em ações configuráveis nos jogos, fornecendo também um overlay visual de feedback para calibragem em tempo real.",
    techStack: ["TypeScript", "React", "Web APIs", "Gamepad API"],
    githubUrl: "https://github.com/nohandsneto/nohands-input",
    liveUrl: "https://nohands-input-demo.vercel.app",
    category: "Acessibilidade",
    accessibilityFeatures: ["Suporte total a controle por sopro e sucção", "Feedback por voz (screen reader friendly)", "Calibração visual de alto contraste", "Navegação por teclado redundante"],
    imageUrl: "/images/project-nohands.jpg"
  },
  {
    id: "2",
    title: "Able Gamers BR Portal",
    slug: "able-gamers-br",
    summary: "Plataforma comunitária e repositório de recursos sobre acessibilidade nos jogos para desenvolvedores brasileiros.",
    description: "Um portal de conteúdo construído com Next.js e integrado com Strapi para servir de referência sobre diretrizes de acessibilidade em jogos (Game Accessibility Guidelines) traduzidas e adaptadas para o contexto brasileiro. Contém guias práticos, análises de acessibilidade de lançamentos de games e fórum de suporte para desenvolvedores adaptarem seus títulos.",
    techStack: ["Next.js", "Strapi", "TypeScript", "Jest", "CSS Modules"],
    githubUrl: "https://github.com/nohandsneto/ablegamers-br",
    liveUrl: "https://ablegamers.org.br",
    category: "Games",
    accessibilityFeatures: ["WCAG 2.1 AAA Compliant", "Leitor de tela otimizado", "Fontes dislexia-friendly integradas", "Ajuste de contraste dinâmico"],
    imageUrl: "/images/project-ablegamers.jpg"
  },
  {
    id: "3",
    title: "Accessible Gamer HUD",
    slug: "accessible-gamer-hud",
    summary: "Overlay customizável de stream que exibe comandos de acessibilidade em tempo real para os espectadores.",
    description: "Ferramenta desenvolvida para streamers com deficiência que exibe na tela um HUD com as teclas pressionadas e comandos de voz ou controle ocular que estão sendo utilizados para jogar. Isso ajuda a educar o público sobre como pessoas PcD jogam competitivamente e cria uma experiência de transmissão mais engajadora.",
    techStack: ["React", "Node.js", "Socket.io", "Web Audio API"],
    githubUrl: "https://github.com/nohandsneto/gamer-hud",
    category: "Acessibilidade",
    accessibilityFeatures: ["Controles redimensionáveis", "Contrastes dinâmicos baseados no jogo de fundo", "Sintetizador de voz integrado para relatar comandos ativos"],
    imageUrl: "/images/project-hud.jpg"
  },
  {
    id: "4",
    title: "QuebraDev Site Oficial",
    slug: "quebradev-site",
    summary: "Remodelagem acessível da plataforma do coletivo de tecnologia das periferias do Brasil.",
    description: "Projeto de reestruturação do site do podcast QuebraDev. O foco principal foi tornar todo o acervo de episódios, transcrições e artigos 100% navegável por pessoas com diferentes deficiências, além de otimizar a performance para conexões de baixa velocidade em dispositivos móveis populares.",
    techStack: ["Next.js", "Vanilla CSS", "TypeScript", "Node.js"],
    githubUrl: "https://github.com/nohandsneto/quebradev-web",
    liveUrl: "https://quebradev.com.br",
    category: "Web",
    accessibilityFeatures: ["Transcrições completas de episódios com controle de playback acelerado", "Leve e otimizado para navegadores antigos", "Textos em linguagem simples (plain language)"],
    imageUrl: "/images/project-quebradev.jpg"
  }
];

const liveSchedule: LiveScheduleItem[] = [
  { id: "s1", dayOfWeek: "Terça-feira", time: "19:00 - 21:00", platform: "Twitch", url: "https://twitch.tv/NoHandsNETO", topic: "Desenvolvimento Web Acessível & Live Coding" },
  { id: "s2", dayOfWeek: "Quinta-feira", time: "19:00 - 22:00", platform: "Twitch", url: "https://twitch.tv/NoHandsNETO", topic: "Gameplay com Acessibilidade Ocular & Sip-and-Puff" },
  { id: "s3", dayOfWeek: "Sábado", time: "15:00 - 18:00", platform: "Twitch / YouTube", url: "https://youtube.com/@NoHandsNETO", topic: "Bate-papo PcD, Able Gamers BR & Entrevistas" }
];

const accordionContent: PlatformContent[] = [
  {
    platform: "Twitch (Lives Recentes)",
    icon: "twitch",
    items: [
      { id: "t1", title: "Jogando Elden Ring usando controle ocular e sopro! Desafio completo", date: "22/06/2026", url: "https://twitch.tv/videos/mock1", durationOrDetail: "2h 45m" },
      { id: "t2", title: "Live coding: Criando componentes Next.js com WCAG AAA do zero", date: "20/06/2026", url: "https://twitch.tv/videos/mock2", durationOrDetail: "3h 10m" },
      { id: "t3", title: "Review de acessibilidade: O novo controle da Sony / Access Controller", date: "17/06/2026", url: "https://twitch.tv/videos/mock3", durationOrDetail: "1h 55m" },
      { id: "t4", title: "Bate-papo: O cenário de eSports para pessoas PcD no Brasil", date: "15/06/2026", url: "https://twitch.tv/videos/mock4", durationOrDetail: "2h 15m" },
      { id: "t5", title: "Jogando Forza Motorsport com recursos de acessibilidade para cegos", date: "12/06/2026", url: "https://twitch.tv/videos/mock5", durationOrDetail: "3h 05m" }
    ]
  },
  {
    platform: "YouTube (Vídeos e Tutoriais)",
    icon: "youtube",
    items: [
      { id: "y1", title: "Como programar sem usar as mãos? Minha rotina e setup de dev PcD", date: "18/06/2026", url: "https://youtube.com/watch?v=mock1", durationOrDetail: "15:20" },
      { id: "y2", title: "Acessibilidade na Web: Introdução prática às diretrizes ARIA", date: "14/06/2026", url: "https://youtube.com/watch?v=mock2", durationOrDetail: "22:45" },
      { id: "y3", title: "Able Gamers Brasil: Como ajudamos pessoas PcD a jogar", date: "10/06/2026", url: "https://youtube.com/watch?v=mock3", durationOrDetail: "18:10" },
      { id: "y4", title: "Entrevista com o time do QuebraDev: Tecnologia das bordas pras bordas", date: "05/06/2026", url: "https://youtube.com/watch?v=mock4", durationOrDetail: "45:30" },
      { id: "y5", title: "Configurando o Tobii Eye Tracker 5 para produtividade no VS Code", date: "01/06/2026", url: "https://youtube.com/watch?v=mock5", durationOrDetail: "12:15" }
    ]
  },
  {
    platform: "Artigos e Matérias",
    icon: "article",
    items: [
      { id: "a1", title: "Guia de Acessibilidade: Construindo formulários Next.js que todos usam", date: "21/06/2026", url: "/conteudo/artigos/formularios-acessiveis" },
      { id: "a2", title: "O que a indústria de jogos pode aprender com a Web sobre acessibilidade", date: "15/06/2026", url: "/conteudo/artigos/jogos-e-web" },
      { id: "a3", title: "Minha jornada de superação e reabilitação através dos códigos", date: "08/06/2026", url: "/conteudo/artigos/jornada-superacao" },
      { id: "a4", title: "Entrevista para a Época Negócios: Tecnologia Assistiva no mercado de TI", date: "28/05/2026", url: "https://epocanegocios.globo.com/exemplo" },
      { id: "a5", title: "QuebraDev: Por que falar de acessibilidade na quebrada é revolucionário", date: "20/05/2026", url: "/conteudo/artigos/acessibilidade-quebrada" }
    ]
  }
];

// API Functions with artificial delay to simulate Strapi requests
export async function getProjects(): Promise<Project[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  await new Promise(resolve => setTimeout(resolve, 100));
  return projects.find(p => p.slug === slug);
}

export async function getLiveSchedule(): Promise<LiveScheduleItem[]> {
  await new Promise(resolve => setTimeout(resolve, 150));
  return liveSchedule;
}

export async function getAccordionContent(): Promise<PlatformContent[]> {
  await new Promise(resolve => setTimeout(resolve, 250));
  return accordionContent;
}

export async function getLiveStatus(): Promise<LiveStatus> {
  try {
    const twitchResponse = await fetch("http://localhost:3001/api/live-status/twitch");
    const twitchData: LiveStatus = await twitchResponse.json();

    if (twitchData.isLive) {
      return twitchData; 
    }

    const youtubeResponse = await fetch("http://localhost:3001/api/live-status/youtube");
    const youtubeData: LiveStatus = await youtubeResponse.json();

    if (youtubeData.isLive) {
      return youtubeData; 
    }

    return { isLive: false };

  } catch (error) {
    console.error("Erro ao buscar status da live:", error);
    return { isLive: false };
  }
}

