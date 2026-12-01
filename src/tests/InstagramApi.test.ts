/** @jest-environment node */
import { GET } from "../app/(app)/api/instagram/route";
import { getInstagramPosts } from "../services/instagram";

jest.mock("../services/instagram", () => ({ getInstagramPosts: jest.fn() }));

afterEach(() => jest.restoreAllMocks());

it("retorna somente as publicações disponibilizadas pelo serviço", async () => {
  jest.mocked(getInstagramPosts).mockResolvedValue([{ id: "1", type: "Reel", date: "02/01/2025", url: "https://www.instagram.com/reel/abc/" }]);
  const response = await GET();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ data: [{ id: "1", type: "Reel", date: "02/01/2025", url: "https://www.instagram.com/reel/abc/" }] });
});

it("informa indisponibilidade sem expor o erro interno", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  jest.mocked(getInstagramPosts).mockRejectedValue(new Error("detalhe interno"));
  const response = await GET();
  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({ error: "Não foi possível carregar as publicações do Instagram." });
});
