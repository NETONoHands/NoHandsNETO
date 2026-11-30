import { SaxesParser } from "saxes";
import type { MediaContentItem } from "./api";

const ATOM = "http://www.w3.org/2005/Atom";
const YOUTUBE = "http://www.youtube.com/xml/schemas/2015";

export async function getYouTubeVideos(): Promise<MediaContentItem[]> {
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!channelId || !/^UC[\w-]{22}$/.test(channelId)) {
    throw new Error("YOUTUBE_CHANNEL_ID não configurado ou inválido no frontend.");
  }

  const response = await fetch(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
    { next: { revalidate: 3600 } },
  );
  if (!response.ok) {
    throw new Error(`Falha ao carregar o feed do YouTube: HTTP ${response.status}`);
  }

  const videos: MediaContentItem[] = [];
  const parser = new SaxesParser({ xmlns: true });
  let depth = 0;
  let entry: { id: string; title: string; date: string } | null = null;
  let field: "id" | "title" | "date" | null = null;
  let hasFeed = false;

  parser.on("opentag", (tag) => {
    depth += 1;
    if (depth === 1 && tag.uri === ATOM && tag.local === "feed") hasFeed = true;
    if (depth === 2 && tag.uri === ATOM && tag.local === "entry") {
      entry = { id: "", title: "", date: "" };
    } else if (entry && depth === 3) {
      if (tag.uri === YOUTUBE && tag.local === "videoId") field = "id";
      if (tag.uri === ATOM && tag.local === "title") field = "title";
      if (tag.uri === ATOM && tag.local === "published") field = "date";
    }
  });
  const appendText = (text: string) => {
    if (entry && field) entry[field] += text;
  };
  parser.on("text", appendText);
  parser.on("cdata", appendText);
  parser.on("closetag", (tag) => {
    if (depth === 3) field = null;
    if (depth === 2 && tag.uri === ATOM && tag.local === "entry" && entry) {
      const { id, title, date } = entry;
      const published = new Date(date);
      if (!/^[\w-]{11}$/.test(id) || !title.trim() || Number.isNaN(published.getTime())) {
        throw new Error("Entrada inválida no feed do YouTube.");
      }
      videos.push({
        id,
        title: title.trim(),
        date: new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(published),
        url: `https://www.youtube.com/watch?v=${id}`,
      });
      entry = null;
    }
    depth -= 1;
  });
  parser.write(await response.text()).close();
  if (!hasFeed) throw new Error("Resposta do YouTube não é um feed Atom válido.");
  return videos.slice(0, 6);
}
