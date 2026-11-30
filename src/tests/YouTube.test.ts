import { getYouTubeVideos } from "../services/youtube";

const originalFetch = global.fetch;
const originalChannel = process.env.YOUTUBE_CHANNEL_ID;

beforeEach(() => {
  process.env.YOUTUBE_CHANNEL_ID = "UCabcdefghijklmnopqrstuv";
  global.fetch = jest.fn();
});

afterEach(() => {
  global.fetch = originalFetch;
  if (originalChannel === undefined) delete process.env.YOUTUBE_CHANNEL_ID;
  else process.env.YOUTUBE_CHANNEL_ID = originalChannel;
});

it("lê o feed Atom e solicita revalidação em 1 hora", async () => {
  jest.mocked(fetch).mockResolvedValue({
    ok: true,
    text: async () => `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015"><entry><yt:videoId>abcDEF123_-</yt:videoId><title>Vídeo &amp; acessibilidade</title><published>2021-08-29T12:00:00Z</published></entry></feed>`,
  } as Response);
  await expect(getYouTubeVideos()).resolves.toEqual([{
    id: "abcDEF123_-",
    title: "Vídeo & acessibilidade",
    date: "29/08/2021",
    url: "https://www.youtube.com/watch?v=abcDEF123_-",
  }]);
  expect(fetch).toHaveBeenCalledWith(
    "https://www.youtube.com/feeds/videos.xml?channel_id=UCabcdefghijklmnopqrstuv",
    { next: { revalidate: 3600 } },
  );
});

it("expõe erro quando o canal não está configurado", async () => {
  delete process.env.YOUTUBE_CHANNEL_ID;
  await expect(getYouTubeVideos()).rejects.toThrow("YOUTUBE_CHANNEL_ID");
  expect(fetch).not.toHaveBeenCalled();
});

it("rejeita XML malformado em vez de apresentar uma lista vazia", async () => {
  jest.mocked(fetch).mockResolvedValue({ ok: true, text: async () => "<feed><entry>" } as Response);
  await expect(getYouTubeVideos()).rejects.toThrow();
});

it("distingue feed vazio de falha HTTP", async () => {
  jest.mocked(fetch).mockResolvedValueOnce({
    ok: true,
    text: async () => '<feed xmlns="http://www.w3.org/2005/Atom"></feed>',
  } as Response).mockResolvedValueOnce({ ok: false, status: 503 } as Response);
  await expect(getYouTubeVideos()).resolves.toEqual([]);
  await expect(getYouTubeVideos()).rejects.toThrow("HTTP 503");
});
