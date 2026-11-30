import { getLiveStatus } from "../services/api";

const originalFetch = global.fetch;

beforeEach(() => {
  global.fetch = jest.fn();
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.restoreAllMocks();
});

it("consulta o YouTube mesmo se a Twitch falhar", async () => {
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  jest.spyOn(global, "fetch")
    .mockResolvedValueOnce({ ok: false, status: 500 } as Response)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ isLive: true, platform: "YouTube" }) } as Response);
  await expect(getLiveStatus()).resolves.toEqual({ isLive: true, platform: "YouTube" });
  expect(log).toHaveBeenCalled();
});

it("não informa offline quando uma plataforma não pôde ser consultada", async () => {
  jest.spyOn(console, "error").mockImplementation(() => {});
  jest.spyOn(global, "fetch")
    .mockResolvedValueOnce({ ok: false, status: 500 } as Response)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ isLive: false }) } as Response);
  await expect(getLiveStatus()).rejects.toThrow("Não foi possível verificar todas as plataformas.");
});

it("compartilha consultas simultâneas sem guardar resultados antigos", async () => {
  jest.mocked(fetch).mockResolvedValue({ ok: true, json: async () => ({ isLive: false }) } as Response);
  await Promise.all([getLiveStatus(), getLiveStatus()]);
  expect(fetch).toHaveBeenCalledTimes(2);
  await getLiveStatus();
  expect(fetch).toHaveBeenCalledTimes(4);
});
