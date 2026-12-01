import { getProjects } from "@/services/cms";

export async function GET() {
  return Response.json(await getProjects());
}
