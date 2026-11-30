import "server-only";

export interface InstagramPost {
  id: string;
  url: string;
  type: "Publicação" | "Vídeo" | "Reel";
  date: string;
  imageUrl?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function instagramUrl(value: unknown): URL {
  if (typeof value !== "string") throw new Error("Link de publicação do Instagram inválido.");
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("Link de publicação do Instagram inválido.");
  }
  if (url.protocol !== "https:" || url.port || url.username || url.password ||
      !["instagram.com", "www.instagram.com"].includes(url.hostname) ||
      !/^\/(?:p|reel|tv)\/[\w-]+\/?$/.test(url.pathname)) {
    throw new Error("Link de publicação do Instagram inválido.");
  }
  return url;
}

function imageUrl(value: unknown): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "string") {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" && !url.port && !url.username && !url.password &&
          ["cdninstagram.com", "fbcdn.net"].some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`))) {
        return url.href;
      }
    } catch {
      // The URL is rejected below.
    }
  }
  console.warn("Miniatura do Instagram ignorada por usar uma URL inválida ou não permitida.");
  return undefined;
}

export async function getInstagramPosts(): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  if (!token || !userId || !/^\d+$/.test(userId)) {
    throw new Error("Instagram não configurado: verifique INSTAGRAM_ACCESS_TOKEN e INSTAGRAM_USER_ID.");
  }

  const url = new URL(`https://graph.instagram.com/v27.0/${userId}/media`);
  url.searchParams.set("fields", "id,media_type,permalink,timestamp,media_url,thumbnail_url");
  url.searchParams.set("limit", "6");
  let response: Response;
  try {
    response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new Error("Falha de rede ao consultar o Instagram.");
  }
  if (!response.ok) throw new Error(`Falha ao consultar o Instagram: HTTP ${response.status}`);

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Resposta do Instagram inválida.");
  }
  if (!isRecord(payload) || !Array.isArray(payload.data)) {
    throw new Error("Resposta do Instagram inválida.");
  }

  return payload.data.slice(0, 6).map((item: unknown) => {
    if (!isRecord(item) || typeof item.id !== "string" || !/^\d+$/.test(item.id) ||
        typeof item.timestamp !== "string" || !["IMAGE", "VIDEO", "CAROUSEL_ALBUM"].includes(String(item.media_type))) {
      throw new Error("Publicação do Instagram inválida.");
    }
    const date = new Date(item.timestamp);
    if (Number.isNaN(date.getTime())) throw new Error("Data de publicação do Instagram inválida.");
    const permalink = instagramUrl(item.permalink);
    const type = permalink.pathname.startsWith("/reel/") ? "Reel" : item.media_type === "VIDEO" ? "Vídeo" : "Publicação";
    return {
      id: item.id,
      url: permalink.href,
      type,
      date: new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(date),
      imageUrl: imageUrl(item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url),
    };
  });
}
