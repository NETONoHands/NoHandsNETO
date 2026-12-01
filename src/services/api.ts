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

export interface Article {
  id: string;
  title: string;
  source: string;
  date: string;
  summary: string;
  externalUrl: string;
  internalSlug?: string;
  hasInternalDetail: boolean;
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

export const articles: Article[] = [
  {
    id: "ge-streamers-pcd",
    title: "Conheça 10 jogadores e streamers PCDs",
    source: "ge",
    date: "29/08/2021",
    summary: "Reportagem sobre jogadores e criadores PcD, incluindo Neto e sua atuação pela acessibilidade nos games.",
    externalUrl: "https://ge.globo.com/esports/noticia/conheca-10-jogadores-e-streamers-pcds.ghtml",
    hasInternalDetail: false,
  },
  {
    id: "mgg-nohands",
    title: "NoHands e a acessibilidade nos games",
    source: "Millenium / MGG Brasil",
    date: "23/09/2021",
    summary: "Entrevista sobre a trajetória de Neto como streamer e a importância de compartilhar informações sobre acessibilidade.",
    externalUrl: "https://br.millenium.gg/noticias/7715.html",
    hasInternalDetail: false,
  },
  {
    id: "terra-gamers-pcd",
    title: "Gamers PCD ganham protagonismo com lives",
    source: "Terra / Game On",
    date: "25/05/2021",
    summary: "Vídeo sobre as experiências de Neto e Nerd Surdo com transmissões e acessibilidade nos jogos.",
    externalUrl: "https://www.terra.com.br/gameon/videos/gamers-pcd-ganham-protagonismo-com-lives,9154581.html",
    hasInternalDetail: false,
  },
];

export const projects: Project[] = [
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
      { id: "youtube-channel", title: "Visitar o canal do YouTube", date: "", url: "https://youtube.com/@NoHandsNETO" }
    ]
  },
  {
    platform: "Artigos e Matérias",
    icon: "article",
    items: articles.map(({ id, title, date, externalUrl }) => ({ id, title, date, url: externalUrl }))
  }
];

// Seguro para componentes de cliente: busca os projetos na rota que consulta o CMS.
// Código de servidor deve usar "@/services/cms" diretamente.
export async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch("/api/projetos");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Erro ao carregar projetos, usando dados estáticos:", error);
    return projects;
  }
}

export async function getLiveSchedule(): Promise<LiveScheduleItem[]> {
  await new Promise(resolve => setTimeout(resolve, 150));
  return liveSchedule;
}

export async function getAccordionContent(): Promise<PlatformContent[]> {
  await new Promise(resolve => setTimeout(resolve, 250));
  return accordionContent;
}

let pendingLiveStatus: Promise<LiveStatus> | undefined;

export function getLiveStatus(): Promise<LiveStatus> {
  if (!pendingLiveStatus) {
    pendingLiveStatus = fetchLiveStatus().finally(() => {
      pendingLiveStatus = undefined;
    });
  }
  return pendingLiveStatus;
}

async function fetchLiveStatus(): Promise<LiveStatus> {
  const apiUrl = process.env.NEXT_PUBLIC_LIVE_API_URL || "http://localhost:3001";
  const errors: unknown[] = [];

  for (const platform of ["twitch", "youtube"]) {
    try {
      const response = await fetch(`${apiUrl}/api/live-status/${platform}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) {
        throw new Error(`Consulta ${platform} falhou: HTTP ${response.status}`);
      }
      const data: LiveStatus = await response.json();
      if (typeof data.isLive !== "boolean") {
        throw new Error(`Resposta inválida da consulta ${platform}`);
      }
      if (data.isLive) return data;
    } catch (error) {
      console.error(`Erro ao consultar status ${platform}:`, error);
      errors.push(error);
    }
  }
  if (errors.length > 0) {
    throw new AggregateError(errors, "Não foi possível verificar todas as plataformas.");
  }
  return { isLive: false };
}

