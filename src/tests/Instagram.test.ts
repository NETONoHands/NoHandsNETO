import { getInstagramPosts } from "../services/instagram";

jest.mock("server-only", () => ({}), { virtual: true });

const originalFetch = global.fetch;
const originalToken = process.env.INSTAGRAM_ACCESS_TOKEN;
const originalId = process.env.INSTAGRAM_USER_ID;

beforeEach(() => {
  process.env.INSTAGRAM_ACCESS_TOKEN = "test-token";
  process.env.INSTAGRAM_USER_ID = "123456";
  global.fetch = jest.fn();
});

afterEach(() => {
  global.fetch = originalFetch;
  if (originalToken === undefined) delete process.env.INSTAGRAM_ACCESS_TOKEN;
  else process.env.INSTAGRAM_ACCESS_TOKEN = originalToken;
  if (originalId === undefined) delete process.env.INSTAGRAM_USER_ID;
  else process.env.INSTAGRAM_USER_ID = originalId;
  jest.restoreAllMocks();
});

it("consulta a API da Meta no servidor com cache de uma hora e não retorna o token", async () => {
  jest.mocked(fetch).mockResolvedValue({
    ok: true,
    json: async () => ({ data: [
      { id: "1", media_type: "VIDEO", permalink: "https://www.instagram.com/reel/abc/", timestamp: "2025-01-02T12:00:00+0000", thumbnail_url: "https://scontent.cdninstagram.com/preview.jpg" },
      { id: "2", media_type: "IMAGE", permalink: "https://www.instagram.com/p/def/", timestamp: "2025-01-01T12:00:00+0000", media_url: "https://scontent.fbcdn.net/image.jpg" },
    ] }),
  } as Response);
  const posts = await getInstagramPosts();
  expect(posts).toEqual([
    { id: "1", type: "Reel", date: "02/01/2025", url: "https://www.instagram.com/reel/abc/", imageUrl: "https://scontent.cdninstagram.com/preview.jpg" },
    { id: "2", type: "Publicação", date: "01/01/2025", url: "https://www.instagram.com/p/def/", imageUrl: "https://scontent.fbcdn.net/image.jpg" },
  ]);
  expect(fetch).toHaveBeenCalledWith(
    expect.stringMatching(/^https:\/\/graph\.instagram\.com\/v27\.0\/123456\/media\?/),
    expect.objectContaining({ headers: { Authorization: "Bearer test-token" }, next: { revalidate: 3600 } }),
  );
  expect(JSON.stringify(posts)).not.toContain("test-token");
  expect(jest.mocked(fetch).mock.calls[0][0]).not.toContain("test-token");
});

it("rejeita links externos inválidos e não usa miniaturas de domínios inesperados", async () => {
  const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.mocked(fetch).mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: [{ id: "1", media_type: "IMAGE", permalink: "https://www.instagram.com/p/abc/", timestamp: "2025-01-02T12:00:00Z", media_url: "https://cdninstagram.com.example.org/image.jpg" }] }),
  } as Response).mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: [{ id: "1", media_type: "IMAGE", permalink: "https://example.org/p/abc/", timestamp: "2025-01-02T12:00:00Z" }] }),
  } as Response);
  expect((await getInstagramPosts())[0].imageUrl).toBeUndefined();
  expect(warn).toHaveBeenCalled();
  await expect(getInstagramPosts()).rejects.toThrow("Link de publicação");
});

it("expõe falhas sem retornar uma lista vazia ou dados de erro da Meta", async () => {
  delete process.env.INSTAGRAM_ACCESS_TOKEN;
  await expect(getInstagramPosts()).rejects.toThrow("Instagram não configurado");
  process.env.INSTAGRAM_ACCESS_TOKEN = "test-token";
  jest.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 401 } as Response)
    .mockResolvedValueOnce({ ok: true, json: async () => ({}) } as Response)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ data: [] }) } as Response);
  await expect(getInstagramPosts()).rejects.toThrow("HTTP 401");
  await expect(getInstagramPosts()).rejects.toThrow("Resposta do Instagram inválida");
  await expect(getInstagramPosts()).resolves.toEqual([]);
});
