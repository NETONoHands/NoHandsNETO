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
  isConstruction?: boolean;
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
    id: "guiaderodas",
    title: "Acessibilidade e inclusão no mundo dos eSports e games",
    source: "Guiaderodas",
    date: "",
    summary: "",
    externalUrl: "https://guiaderodas.com/acessibilidade-e-inclusao-no-mundo-dos-esports-e-games/",
    hasInternalDetail: false,
  },
  {
    id: "meups",
    title: "Na prática: como a acessibilidade nos jogos pode mudar vidas",
    source: "MeuPlayStation",
    date: "2023",
    summary: "",
    externalUrl: "https://meups.com.br/especiais/a-acessibilidade-nos-jogos-pode-mudar-vida/",
    hasInternalDetail: false,
  },
  {
    id: "xbox",
    title: "Wakanda Streamers jogam as novidades de novembro no PC Game Pass em lives",
    source: "Xbox Wire",
    date: "2022",
    summary: "",
    externalUrl: "https://news.xbox.com/pt-br/2022/11/21/wakanda-streamers-jogam-as-novidades-de-novembro-no-pc-game-pass-em-lives/",
    hasInternalDetail: false,
  },
  {
    id: "mgn",
    title: "De Pro Players a Streamers de Sucesso",
    source: "MGN Magazine (Mundo Gamer Network)",
    date: "4ª edição, set/2024, págs. 40–41",
    summary: "Perfil coletivo de streamers PcD; conto a trajetória do NerdNews ao QuadStick e defendo jogos como socialização e narrativa, não só entretenimento.",
    externalUrl: "https://mundogamer.network/en/magazine/mgn-magazine-4a-edicao",
    hasInternalDetail: false,
  },
  {
    id: "terra-protagonismo",
    // TODO: conferir título no site antes de publicar.
    title: "Protagonismo dos gamers PcD",
    source: "Terra GameOn",
    date: "",
    summary: "",
    externalUrl: "https://www.terra.com.br/gameon/videos/protagonismo-dos-gamers-pcd,9155732.html",
    hasInternalDetail: false,
  },
  {
    id: "terra-diversidade",
    // TODO: conferir título no site antes de publicar.
    title: "Universo gamer cresce a cada ano e abraça a diversidade",
    source: "Terra GameOn",
    date: "",
    summary: "",
    externalUrl: "https://www.terra.com.br/gameon/universo-gamer-cresce-a-cada-ano-e-abraca-a-diversidade,2270a319e36afe372018f4eea66956d78pex5lkc.html",
    hasInternalDetail: false,
  },
  {
    id: "terra-lives",
    // TODO: conferir título no site antes de publicar.
    title: "Diversidade nos games: gamers PcD ganham protagonismo com lives",
    source: "Terra GameOn",
    date: "",
    summary: "",
    externalUrl: "https://www.terra.com.br/gameon/diversidade-nos-games-gamers-pcd-ganham-protagonismo-com-lives,3f46edd805694fc01ef5ee77af32291d53f7oz5m.html",
    hasInternalDetail: false,
  },
  {
    id: "sbt-pcd",
    // TODO: conferir título no site antes de publicar.
    title: "PcD Streamers chega para dar visibilidade à comunidade",
    source: "SBT Games",
    date: "",
    summary: "",
    externalUrl: "https://tv.sbt.com.br/programas/variedades/sbt-games/noticia/189897-pcd-streamers-chega-para-dar-visibilidade-a-comunidade",
    hasInternalDetail: false,
  },
  {
    id: "uol-pcd",
    // TODO: conferir título no site antes de publicar.
    title: "Gamers com deficiência desabafam: há mais oportunidades, mas pouco acesso",
    source: "UOL Start",
    date: "2022",
    summary: "",
    externalUrl: "https://www.uol.com.br/start/ultimas-noticias/2022/01/08/gamers-com-deficiencia-desabafam-ha-mais-oportunidades-mas-pouco-acesso.htm",
    hasInternalDetail: false,
  },
  {
    id: "g1",
    // TODO: conferir título no site antes de publicar.
    title: "Atores promovem espetáculo para ajudar amigo tetraplégico em Ribeirão Preto",
    source: "G1 Ribeirão Preto e Franca",
    date: "",
    summary: "",
    externalUrl: "https://g1.globo.com/sp/ribeirao-preto-franca/noticia/atores-promovem-espetaculo-para-ajudar-amigo-tetraplegico-em-ribeirao-preto-sp.ghtml",
    hasInternalDetail: false,
  },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "autoCut",
    slug: "autocut",
    summary: "Ferramenta que transcreve lives longas e ajuda a selecionar os melhores candidatos a corte.",
    description: "Transcreve lives longas com Whisper, organiza tempos por palavra e seleciona os melhores candidatos a corte para que a revisão seja feita por texto, sem rever a live inteira.",
    techStack: ["Node.js", "TypeScript", "Whisper", "FFmpeg"],
    githubUrl: "https://github.com/NETONoHands/autoCut",
    category: "Outros",
    accessibilityFeatures: [],
    imageUrl: ""
  },
  {
    id: "2",
    title: "autoEditor",
    slug: "autoeditor",
    summary: "Montagem de vídeos verticais a partir dos cortes selecionados, ainda em construção.",
    description: "Pega os cortes selecionados e monta o vídeo vertical editado, com legenda queimada palavra a palavra, no máximo três palavras por linha e a palavra falada destacada em amarelo.",
    techStack: ["Python", "FastAPI", "FFmpeg", "React", "TypeScript"],
    githubUrl: "https://github.com/NETONoHands/autoEditor",
    category: "Outros",
    accessibilityFeatures: [],
    imageUrl: ""
  },
  {
    id: "3",
    title: "Site do Pokémon",
    slug: "site-pokemon",
    summary: "Pokédex da Geração 1 feita em dupla durante o onboarding de estágio na Aceleradora Ágil.",
    description: "Criamos uma Pokédex da Geração 1 em dupla com Peu Wantuir no onboarding do meu estágio na Aceleradora Ágil. Empolgamos e detalhamos o projeto além do pedido inicial.",
    techStack: ["React", "TypeScript", "Vite", "Node.js", "Express"],
    githubUrl: "https://github.com/NETONoHands/exercicio-pokemon-types",
    category: "Web",
    accessibilityFeatures: [],
    imageUrl: ""
  },
  {
    id: "4",
    title: "App de previsão do tempo",
    slug: "weather-app",
    summary: "Aplicativo de previsão do tempo desenvolvido em JavaScript.",
    description: "Aplicativo de previsão do tempo desenvolvido em JavaScript.",
    techStack: ["JavaScript"],
    githubUrl: "https://github.com/NETONoHands/weather-app",
    category: "Web",
    accessibilityFeatures: [],
    imageUrl: ""
  },
  {
    id: "5",
    title: "Planilhas que viravam sistema",
    slug: "planilhas-sistema",
    summary: "Dashboard e controles financeiros construídos antes da minha transição para programação.",
    description: "Exposição das planilhas que construí antes de programar: dashboard de vendas de 17 lojas em 3 regiões, acompanhamento diário de vendas, KPI e scorecard que decidia premiação de gerentes, e controle financeiro e fluxo de caixa com projeção das parcelas de cartão mês a mês. A atualização mensal, com 20 a 40 mil linhas por loja, travava o computador por 7 a 10 minutos.",
    techStack: ["Planilhas", "Dashboard", "KPIs", "Fluxo de caixa"],
    category: "Outros",
    accessibilityFeatures: [],
    imageUrl: ""
  }
];

const liveSchedule: LiveScheduleItem[] = [
  { id: "s1", dayOfWeek: "Todo dia", time: "18h - 21h", platform: "YouTube e Twitch", url: "https://www.youtube.com/@NoHandsNETO", topic: "Horário permanente" }
];

const accordionContent: PlatformContent[] = [
  {
    platform: "Já joguei",
    icon: "youtube",
    items: [
      { id: "valorant", title: "Valorant — lives jogando com a boca", date: "", url: "https://www.youtube.com/playlist?list=PLR6rmcE5-3sVwKe6TdfOX9vh4Hs2UyH5f" },
      { id: "hearthstone", title: "HearthStone — lives jogando com a boca", date: "", url: "https://www.youtube.com/playlist?list=PLZmiFP4OrzRs" },
      { id: "gta-v", title: "GTA V — lives jogando com a boca", date: "", url: "https://www.youtube.com/playlist?list=PLcf50j4ISfdM" },
      { id: "pokemon-fire-red", title: "Pokémon Fire Red — série com a boca, até a Elite 4", date: "", url: "https://www.youtube.com/playlist?list=PLKb7Tn0nZJrc" },
      { id: "disco-elysium", title: "Disco Elysium — lives jogando com a boca", date: "", url: "https://www.youtube.com/playlist?list=PLR6rmcE5-3sVocpigVBVCtk8Uabw8_Ap7" }
    ]
  },
  {
    platform: "Inglês sem gramática travada",
    icon: "english",
    items: [
      // TODO: linkar https://www.youtube.com/playlist?list=PLOOo1hsNCQgs quando tiver vídeos.
      { id: "english-construction", title: "Correções de vestibular/ENEM e dicas de inglês estão a caminho", date: "", url: "", isConstruction: true }
    ]
  },
  {
    platform: "Artigos e Matérias",
    icon: "article",
    items: articles.map(({ id, title, date, externalUrl }) => ({ id, title, date, url: externalUrl }))
  },
  {
    platform: "Vídeos e participações",
    icon: "youtube",
    items: [
      { id: "jf-legend", title: "Pessoas com Deficiência Podem e Devem Jogar! Conheça os Controles Adaptados — JF Legend", date: "", url: "https://www.youtube.com/watch?v=kVckrCu6bnM" },
      { id: "predator", title: "Batalha de Influenciadores — Cidão x Neto (No Hands) — Predator Gaming BR", date: "", url: "https://www.youtube.com/watch?v=SxayeHVy-QQ&list=PLUOPZQCg07vb90BK40XCJuUqRbsRwTSLS&index=4" },
      // TODO: conferir título no site antes de publicar.
      { id: "ablegamers-especial", title: "LIVE ESPECIAL PARA ABLEGAMERS BRASIL! Feat. Firmezinha e NoHandsNETO", date: "", url: "https://www.youtube.com/watch?v=0JsqRs_rbR8" },
      // TODO: conferir título no site antes de publicar.
      { id: "lais-souza", title: "Esse controle me fez voltar a jogar videogame — Laís Souza", date: "", url: "https://www.youtube.com/watch?v=UlCspIaNt9A" },
      // TODO: conferir título no site antes de publicar.
      { id: "terra-video", title: "Diversidade nos games: Gamers PCD ganham protagonismo com lives — Terra", date: "", url: "https://www.youtube.com/watch?v=7BeNrwa9oDo" },
      // TODO: conferir título no site antes de publicar.
      { id: "gaules", title: "Gaules doa 10 mil reais para streamer PcD (NoHandsNETO) — Cortes do Gaules", date: "", url: "https://www.youtube.com/watch?v=Unb65GODomM" }
    ]
  },
  {
    platform: "Conversas e podcasts",
    icon: "podcast",
    items: [
      // TODO: popular quando o Manuel passar os links dos podcasts.
      { id: "podcasts-construction", title: "Conversas e podcasts estão a caminho", date: "", url: "", isConstruction: true }
    ]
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

