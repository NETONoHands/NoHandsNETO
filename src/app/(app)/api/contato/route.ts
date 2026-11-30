import { validateContact, type ContactFormData } from "../../../services/contact";

function isContactFormData(value: unknown): value is ContactFormData {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  return ["nome", "email", "assunto", "mensagem"].every((key) => typeof data[key] === "string");
}

export async function POST(request: Request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return Response.json({ error: "Formato de dados inválido." }, { status: 415 });
  }

  let data: unknown;
  try {
    if (!request.body) return Response.json({ error: "Dados inválidos." }, { status: 400 });
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let body = "";
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 32768) {
        await reader.cancel();
        return Response.json({ error: "Dados muito grandes." }, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    data = JSON.parse(body + decoder.decode());
  } catch {
    return Response.json({ error: "Dados inválidos." }, { status: 400 });
  }

  if (!isContactFormData(data) || Object.keys(validateContact(data)).length > 0) {
    return Response.json({ error: "Confira os dados do formulário." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_EMAIL_FROM;
  const to = process.env.CONTACT_EMAIL_TO;
  if (!apiKey || !from || !to) {
    console.error("Envio de contato não configurado: verifique as variáveis do Resend.");
    return Response.json({ error: "O envio por e-mail está indisponível. Use o WhatsApp." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email.trim(),
        subject: `Contato pelo site: ${data.assunto.trim()}`,
        text: `Nome: ${data.nome.trim()}\nE-mail: ${data.email.trim()}\n\n${data.mensagem.trim()}`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error("Resend recusou o envio de contato:", response.status);
      return Response.json({ error: "Não foi possível confirmar o envio. Use o WhatsApp ou tente novamente." }, { status: 502 });
    }

    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id) {
      console.error("Resend retornou uma resposta de envio inválida.");
      return Response.json({ error: "Não foi possível confirmar o envio. Use o WhatsApp ou tente novamente." }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Erro ao consultar o serviço de envio de contato:", error instanceof Error ? error.message : "erro desconhecido");
    return Response.json({ error: "Não foi possível confirmar o envio. Use o WhatsApp ou tente novamente." }, { status: 502 });
  }
}
