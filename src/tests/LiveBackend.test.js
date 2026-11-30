/** @jest-environment node */
/* eslint-disable @typescript-eslint/no-require-imports -- O teste reinicializa os módulos e seus caches. */
jest.mock("../../back/node_modules/axios", () => ({ post: jest.fn(), get: jest.fn() }));

let server;
let axios;
let baseUrl;
const originalEnv = { ...process.env };

beforeEach(async () => {
  jest.resetModules();
  process.env.TWITCH_CLIENT_ID = "test-client";
  process.env.TWITCH_CLIENT_SECRET = "test-secret";
  process.env.YOUTUBE_API_KEY = "test-key";
  process.env.YOUTUBE_CHANNEL_ID = "test-channel";
  axios = require("../../back/node_modules/axios");
  axios.post.mockReset();
  axios.get.mockReset();
  jest.spyOn(console, "error").mockImplementation(() => {});
  const app = require("../../back/server");
  server = await new Promise((resolve) => {
    const listener = app.listen(0, "127.0.0.1", () => resolve(listener));
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterEach(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  process.env = { ...originalEnv };
  jest.restoreAllMocks();
});

it("compartilha consultas concorrentes e reutiliza token e status até o vencimento", async () => {
  let now = Date.now();
  jest.spyOn(Date, "now").mockImplementation(() => now);
  axios.post.mockResolvedValue({ data: { access_token: "token", expires_in: 3600 } });
  axios.get.mockResolvedValue({ data: { data: [] } });
  const responses = await Promise.all(Array.from({ length: 3 }, () => fetch(`${baseUrl}/api/live-status/twitch`)));
  expect(await Promise.all(responses.map((response) => response.json()))).toEqual([
    { isLive: false }, { isLive: false }, { isLive: false },
  ]);
  expect(axios.post).toHaveBeenCalledTimes(1);
  expect(axios.get).toHaveBeenCalledTimes(1);
  expect(axios.get.mock.calls[0][1].timeout).toBe(5000);
  now += 30001;
  expect((await fetch(`${baseUrl}/api/live-status/twitch`)).status).toBe(200);
  expect(axios.post).toHaveBeenCalledTimes(1);
  expect(axios.get).toHaveBeenCalledTimes(2);
});

it("renova token rejeitado pela Twitch e preserva o estado ao vivo", async () => {
  axios.post
    .mockResolvedValueOnce({ data: { access_token: "old", expires_in: 3600 } })
    .mockResolvedValueOnce({ data: { access_token: "new", expires_in: 3600 } });
  axios.get
    .mockRejectedValueOnce({ response: { status: 401 } })
    .mockResolvedValueOnce({ data: { data: [{ title: "Live", game_name: "Game" }] } });
  const response = await fetch(`${baseUrl}/api/live-status/twitch`);
  expect(await response.json()).toMatchObject({ isLive: true, platform: "Twitch" });
  expect(axios.post).toHaveBeenCalledTimes(2);
  expect(axios.get.mock.calls[1][1].headers.Authorization).toBe("Bearer new");
});

it("não armazena falhas ou respostas inválidas como offline", async () => {
  axios.get.mockRejectedValueOnce({ code: "ETIMEDOUT" })
    .mockResolvedValueOnce({ data: {} })
    .mockResolvedValueOnce({ data: { items: [] } });
  expect((await fetch(`${baseUrl}/api/live-status/youtube`)).status).toBe(502);
  expect((await fetch(`${baseUrl}/api/live-status/youtube`)).status).toBe(502);
  expect(await (await fetch(`${baseUrl}/api/live-status/youtube`)).json()).toEqual({ isLive: false });
  expect(axios.get).toHaveBeenCalledTimes(3);
});

it("retorna o vídeo ao vivo do YouTube e reutiliza a consulta", async () => {
  axios.get.mockResolvedValue({ data: { items: [{
    id: { videoId: "video_123" },
    snippet: { liveBroadcastContent: "live", title: "Live", channelTitle: "Canal" },
  }] } });
  const first = await fetch(`${baseUrl}/api/live-status/youtube`);
  expect(await first.json()).toMatchObject({ isLive: true, liveUrl: "https://www.youtube.com/watch?v=video_123" });
  expect((await fetch(`${baseUrl}/api/live-status/youtube`)).status).toBe(200);
  expect(axios.get).toHaveBeenCalledTimes(1);
});
