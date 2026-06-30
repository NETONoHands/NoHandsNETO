import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Contato from "../app/contato/page";

describe("Contato Form Component", () => {
  it("renders form fields correctly with accessibility labels", () => {
    render(<Contato />);

    expect(screen.getByLabelText(/Nome Completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Endereço de E-mail/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Assunto/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Sua Mensagem/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Enviar Mensagem/i })).toBeInTheDocument();
  });

  it("shows validation error alerts on empty submit", async () => {
    render(<Contato />);

    const submitBtn = screen.getByRole("button", { name: /Enviar Mensagem/i });
    fireEvent.click(submitBtn);

    // Form errors box should render
    const alertBox = await screen.findByRole("alert");
    expect(alertBox).toHaveTextContent(/corrija os erros no formulário/i);

    // Check individual fields errors
    expect(screen.getByText("O nome é obrigatório.")).toBeInTheDocument();
    expect(screen.getByText("O e-mail é obrigatório.")).toBeInTheDocument();
    expect(screen.getByText("O assunto é obrigatório.")).toBeInTheDocument();
    expect(screen.getByText("A mensagem é obrigatória.")).toBeInTheDocument();
  });

  it("checks email format validation", async () => {
    render(<Contato />);

    const emailInput = screen.getByLabelText(/Endereço de E-mail/i);
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });

    const submitBtn = screen.getByRole("button", { name: /Enviar Mensagem/i });
    fireEvent.click(submitBtn);

    const emailError = await screen.findByText("Insira um endereço de e-mail válido.");
    expect(emailError).toBeInTheDocument();
  });

  it("submits successfully and shows success banner", async () => {
    render(<Contato />);

    // Fill form
    fireEvent.change(screen.getByLabelText(/Nome Completo/i), { target: { value: "Neto Teste" } });
    fireEvent.change(screen.getByLabelText(/Endereço de E-mail/i), { target: { value: "teste@neto.com" } });
    fireEvent.change(screen.getByLabelText(/Assunto/i), { target: { value: "Testando formulário" } });
    fireEvent.change(screen.getByLabelText(/Sua Mensagem/i), { target: { value: "Esta é uma mensagem de teste longa com mais de dez letras." } });

    const submitBtn = screen.getByRole("button", { name: /Enviar Mensagem/i });
    fireEvent.click(submitBtn);

    // Wait for mock asynchronous delay of 1.5s
    await waitFor(
      () => {
        expect(screen.getByRole("status")).toHaveTextContent("Mensagem Enviada com Sucesso!");
      },
      { timeout: 2000 }
    );
  });
});
