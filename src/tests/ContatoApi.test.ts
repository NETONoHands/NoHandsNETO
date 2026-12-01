/** @jest-environment node */
import { POST } from "../app/(app)/api/contato/route";

const originalFetch = global.fetch;
const originalEnv = { ...process.env };
const contact = { nome: "Pessoa Teste", email: "teste@example.com", assunto: "Teste", mensagem: "Mensagem para contato." };

function request(data: unknown) {
  return new Request("http://localhost/api/contato", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

beforeEach(() => {
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_EMAIL_FROM = "sender@example.com";
  process.env.CONTACT_EMAIL_TO = "receiver@example.com";
  global.fetch = jest.fn();
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  global.fetch = originalFetch;
  process.env = { ...originalEnv };
  jest.restoreAllMocks();
});

it("valida os dados no servidor e rejeita conteúdo inválido nos cabeçalhos", async () => {
  expect((await POST(request({ ...contact, assunto: "Teste\r\nBcc: other@example.com" }))).status).toBe(400);
  expect((await POST(request({ ...contact, mensagem: "curta" }))).status).toBe(400);
  expect((await POST(request({ ...contact, mensagem: "x".repeat(2001) }))).status).toBe(400);
  expect(fetch).not.toHaveBeenCalled();
});

it("rejeita formatos e corpos excessivos antes de chamar o serviço", async () => {
  const wrongType = new Request("http://localhost/api/contato", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(contact),
  });
  expect((await POST(wrongType)).status).toBe(415);
  expect((await POST(request({ ...contact, mensagem: "x".repeat(33000) }))).status).toBe(413);
  expect(fetch).not.toHaveBeenCalled();
});

it("encaminha os dados ao Resend com destinatário e remetente configurados", async () => {
  jest.mocked(fetch).mockResolvedValue(Response.json({ id: "email-id" }));
  const response = await POST(request(contact));
  expect(response.status).toBe(200);
  expect(fetch).toHaveBeenCalledWith("https://api.resend.com/emails", expect.objectContaining({
    method: "POST",
    body: JSON.stringify({
      from: "sender@example.com",
      to: ["receiver@example.com"],
      reply_to: contact.email,
      subject: "Contato pelo site: Teste",
      text: "Nome: Pessoa Teste\nE-mail: teste@example.com\n\nMensagem para contato.",
    }),
  }));
});

it("informa indisponibilidade sem configuração e não envia", async () => {
  delete process.env.RESEND_API_KEY;
  expect((await POST(request(contact))).status).toBe(503);
  expect(fetch).not.toHaveBeenCalled();
});

it("não confirma sucesso se o Resend falhar ou retornar resposta inválida", async () => {
  jest.mocked(fetch)
    .mockResolvedValueOnce(new Response(null, { status: 429 }))
    .mockResolvedValueOnce(Response.json({}))
    .mockRejectedValueOnce(new Error("offline"));
  expect((await POST(request(contact))).status).toBe(502);
  expect((await POST(request(contact))).status).toBe(502);
  expect((await POST(request(contact))).status).toBe(502);
});
