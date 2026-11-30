import { getInstagramPosts } from "../../../services/instagram";

export async function GET() {
  try {
    return Response.json({ data: await getInstagramPosts() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Erro ao consultar publicações do Instagram:", error instanceof Error ? error.message : "erro desconhecido");
    return Response.json(
      { error: "Não foi possível carregar as publicações do Instagram." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
