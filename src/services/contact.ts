export function whatsappLink(message: string): string {
  return `https://wa.me/5516994579141?text=${encodeURIComponent(message)}`;
}

export interface ContactFormData {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export function validateContact(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const nome = data.nome.trim();
  const email = data.email.trim();
  const assunto = data.assunto.trim();
  const mensagem = data.mensagem.trim();

  if (!nome) errors.nome = "O nome é obrigatório.";
  else if (nome.length < 3) errors.nome = "O nome deve ter pelo menos 3 caracteres.";
  else if (nome.length > 100 || /[\u0000-\u001f\u007f]/.test(nome)) errors.nome = "Insira um nome válido de até 100 caracteres.";

  if (!email) errors.email = "O e-mail é obrigatório.";
  else if (email.length > 254 || /[\u0000-\u001f\u007f]/.test(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Insira um endereço de e-mail válido.";

  if (!assunto) errors.assunto = "O assunto é obrigatório.";
  else if (assunto.length > 200 || /[\u0000-\u001f\u007f]/.test(assunto)) errors.assunto = "Insira um assunto válido de até 200 caracteres.";

  if (!mensagem) errors.mensagem = "A mensagem é obrigatória.";
  else if (mensagem.length < 10) errors.mensagem = "A mensagem deve conter pelo menos 10 caracteres.";
  else if (mensagem.length > 2000) errors.mensagem = "A mensagem deve conter no máximo 2000 caracteres.";

  return errors;
}
