import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Contato from "../app/(app)/contato/page";

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});

function fillForm() {
  fireEvent.change(screen.getByLabelText(/Nome Completo/i), { target: { value: "Pessoa Teste" } });
  fireEvent.change(screen.getByLabelText(/Endereço de E-mail/i), { target: { value: "teste@example.com" } });
  fireEvent.change(screen.getByLabelText(/Assunto/i), { target: { value: "Teste de contato" } });
  fireEvent.change(screen.getByLabelText(/Sua Mensagem/i), { target: { value: "Mensagem de teste para contato." } });
}

it("valida os campos antes de enviar por e-mail ou WhatsApp", () => {
  render(<Contato />);
  fireEvent.click(screen.getByRole("button", { name: /Enviar por E-mail/i }));
  expect(screen.getByRole("alert")).toHaveTextContent(/corrija os erros/i);
  expect(screen.getByText("O nome é obrigatório.")).toBeInTheDocument();
  expect(screen.getByText("O e-mail é obrigatório.")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(/Endereço de E-mail/i), { target: { value: "invalido" } });
  fireEvent.click(screen.getByRole("link", { name: /Enviar pelo WhatsApp/i }));
  expect(screen.getByText("Insira um endereço de e-mail válido.")).toBeInTheDocument();
});

it("abre o WhatsApp com os dados preenchidos sem afirmar que a mensagem foi enviada", () => {
  render(<Contato />);
  fillForm();
  const link = screen.getByRole("link", { name: /Enviar pelo WhatsApp/i });
  const url = new URL(link.getAttribute("href")!);
  expect(url.hostname).toBe("wa.me");
  expect(url.searchParams.get("text")).toContain("E-mail: teste@example.com");
  expect(url.searchParams.get("text")).toContain("Mensagem de teste para contato.");
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});

it("informa sucesso somente depois que a API aceita o envio", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) });
  render(<Contato />);
  fillForm();
  fireEvent.click(screen.getByRole("button", { name: /Enviar por E-mail/i }));
  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Mensagem recebida para envio!"));
  expect(fetch).toHaveBeenCalledWith("/api/contato", expect.objectContaining({ method: "POST" }));
});

it("não exibe sucesso quando a resposta não confirma o envio", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => ({}) });
  render(<Contato />);
  fillForm();
  fireEvent.click(screen.getByRole("button", { name: /Enviar por E-mail/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível confirmar o envio");
  expect(screen.getByLabelText(/Sua Mensagem/i)).toHaveValue("Mensagem de teste para contato.");
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
});

it("mantém os dados e mostra erro quando o envio falha", async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error("offline"));
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  render(<Contato />);
  fillForm();
  fireEvent.click(screen.getByRole("button", { name: /Enviar por E-mail/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível confirmar o envio");
  expect(screen.getByLabelText(/Sua Mensagem/i)).toHaveValue("Mensagem de teste para contato.");
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  log.mockRestore();
});
