import { getPayload } from "payload";
import config from "@payload-config";
import { articles as fallbackArticles, projects as fallbackProjects, type Article, type Project } from "./api";

export interface ServiceItem {
  id: string;
  name: string;
  type: "setup" | "aula";
  price?: number;
  description?: string;
}

export const fallbackServices: ServiceItem[] = [
  { id: "setup-basico", name: "Básico", type: "setup", price: 100 },
  { id: "setup-intermediario", name: "Intermediário", type: "setup", price: 220 },
  { id: "setup-avancado", name: "Avançado", type: "setup", price: 450 },
];

// Sem banco configurado ou com falha na consulta, o site continua servindo os dados estáticos.
async function fromCms<T>(query: (payload: Awaited<ReturnType<typeof getPayload>>) => Promise<T[]>, fallback: T[]): Promise<T[]> {
  if (!process.env.DATABASE_URL) return fallback;
  try {
    const payload = await getPayload({ config });
    const result = await query(payload);
    return result.length > 0 ? result : fallback;
  } catch (error) {
    console.error("Erro ao consultar o CMS, usando dados estáticos:", error);
    return fallback;
  }
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(value));
}

export function getProjects(): Promise<Project[]> {
  return fromCms(async (payload) => {
    const { docs } = await payload.find({ collection: "projects", limit: 100, depth: 1, sort: "createdAt" });
    return docs.map((doc) => ({
      id: String(doc.id),
      title: doc.title,
      slug: doc.slug,
      summary: doc.summary,
      description: doc.description,
      techStack: (doc.techStack ?? []).map((item) => item.name),
      githubUrl: doc.githubUrl || undefined,
      liveUrl: doc.liveUrl || undefined,
      category: doc.category,
      accessibilityFeatures: (doc.accessibilityFeatures ?? []).map((item) => item.text),
      imageUrl: typeof doc.image === "object" && doc.image?.url ? doc.image.url : "",
    }));
  }, fallbackProjects);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((project) => project.slug === slug);
}

export function getArticles(): Promise<Article[]> {
  return fromCms(async (payload) => {
    const { docs } = await payload.find({ collection: "articles", limit: 100, sort: "-date" });
    return docs.map((doc) => ({
      id: String(doc.id),
      title: doc.title,
      source: doc.source,
      date: formatDate(doc.date),
      summary: doc.summary,
      externalUrl: doc.externalUrl,
      hasInternalDetail: false,
    }));
  }, fallbackArticles);
}

export function getServices(): Promise<ServiceItem[]> {
  return fromCms(async (payload) => {
    const { docs } = await payload.find({ collection: "services", limit: 100, sort: "order" });
    return docs.map((doc) => ({
      id: String(doc.id),
      name: doc.name,
      type: doc.type,
      price: doc.price ?? undefined,
      description: doc.description || undefined,
    }));
  }, fallbackServices);
}
