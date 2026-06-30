"use client";

import React, { useState } from "react";
import styles from "./contato.module.css";

interface FormData {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

interface FormErrors {
  nome?: string;
  email?: string;
  assunto?: string;
  mensagem?: string;
}

export default function Contato() {
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = "O nome é obrigatório.";
    } else if (formData.nome.trim().length < 3) {
      newErrors.nome = "O nome deve ter pelo menos 3 caracteres.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "O e-mail é obrigatório.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Insira um endereço de e-mail válido.";
    }

    if (!formData.assunto.trim()) {
      newErrors.assunto = "O assunto é obrigatório.";
    }

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = "A mensagem é obrigatória.";
    } else if (formData.mensagem.trim().length < 10) {
      newErrors.mensagem = "A mensagem deve conter pelo menos 10 caracteres.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Live validation clean-up once user starts correcting
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate Strapi API POST /api/lead
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitted(true);
      setFormData({ nome: "", email: "", assunto: "", mensagem: "" });
      setErrors({});
    } catch (err) {
      console.error("Erro ao enviar mensagem", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialContacts = [
    { name: "Twitch", url: "https://twitch.tv/NoHandsNETO", label: "Twitch: NoHandsNETO", icon: "🎮" },
    { name: "YouTube", url: "https://youtube.com/@NoHandsNETO", label: "YouTube: NoHandsNETO", icon: "📺" },
    { name: "GitHub", url: "https://github.com/nohandsneto", label: "GitHub: nohandsneto", icon: "💻" },
    { name: "LinkedIn", url: "https://linkedin.com/in/nohandsneto", label: "LinkedIn: nohandsneto", icon: "👔" },
    { name: "Twitter/X", url: "https://twitter.com/nohandsneto", label: "Twitter: @nohandsneto", icon: "🐦" },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Vamos Conversar?</h1>
      <p className={styles.introText}>
        Entre em contato para consultorias de acessibilidade digital, palestras em eventos, parcerias de streaming ou
        apenas para bater um papo.
      </p>

      {submitted ? (
        <div className={styles.successBanner} role="status" aria-live="polite">
          <span className={styles.successIcon} aria-hidden="true">
            ✅
          </span>
          <h2 className={styles.successTitle}>Mensagem Enviada com Sucesso!</h2>
          <p className={styles.successText}>
            Muito obrigado pelo seu contato. Responderei sua mensagem no e-mail informado o mais rápido possível!
          </p>
          <button onClick={() => setSubmitted(false)} className="btn-primary" style={{ marginTop: "1rem" }}>
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <div className={styles.layout}>
          {/* Informational column */}
          <section className={styles.infoSection} aria-labelledby="contact-info-heading">
            <h2 id="contact-info-heading" className={styles.infoTitle}>
              Canais de Contato
            </h2>
            <p className={styles.infoText}>
              Se preferir, você pode me contatar diretamente por meio das minhas redes sociais ou através do e-mail comercial:
            </p>
            <p className={styles.infoText} style={{ fontWeight: "700" }}>
              📧 comercial@nohandsneto.com.br
            </p>

            <ul className={styles.socialList} aria-label="Links diretos para redes sociais">
              {socialContacts.map((contact) => (
                <li key={contact.name} className={styles.socialItem}>
                  <a
                    href={contact.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Falar comigo pelo ${contact.name}`}
                  >
                    <span className={styles.socialIcon} aria-hidden="true">
                      {contact.icon}
                    </span>
                    <span>{contact.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Form column */}
          <section aria-labelledby="contact-form-heading">
            <h2 id="contact-form-heading" className="sr-only">
              Formulário de Contato por E-mail
            </h2>
            
            {Object.keys(errors).length > 0 && (
              <div 
                role="alert" 
                style={{ 
                  backgroundColor: "rgba(236, 72, 153, 0.1)", 
                  border: "1px solid var(--accent-tertiary)", 
                  padding: "1rem", 
                  borderRadius: "var(--radius-sm)", 
                  marginBottom: "1.5rem",
                  fontSize: "0.9rem",
                  fontWeight: "bold",
                  color: "var(--text-primary)"
                }}
              >
                Por favor, corrija os erros no formulário abaixo antes de enviar.
              </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              {/* Nome */}
              <div className={styles.formGroup}>
                <label htmlFor="form-nome" className={styles.label}>
                  Nome Completo
                  <span className={styles.required} aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  id="form-nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  className={`${styles.input} ${errors.nome ? styles.inputInvalid : ""}`}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.nome}
                  aria-describedby={errors.nome ? "error-nome" : undefined}
                />
                {errors.nome && (
                  <span id="error-nome" className={styles.errorMsg}>
                    {errors.nome}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className={styles.formGroup}>
                <label htmlFor="form-email" className={styles.label}>
                  Endereço de E-mail
                  <span className={styles.required} aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="email"
                  id="form-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${styles.input} ${errors.email ? styles.inputInvalid : ""}`}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && (
                  <span id="error-email" className={styles.errorMsg}>
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Assunto */}
              <div className={styles.formGroup}>
                <label htmlFor="form-assunto" className={styles.label}>
                  Assunto
                  <span className={styles.required} aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  type="text"
                  id="form-assunto"
                  name="assunto"
                  value={formData.assunto}
                  onChange={handleChange}
                  className={`${styles.input} ${errors.assunto ? styles.inputInvalid : ""}`}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.assunto}
                  aria-describedby={errors.assunto ? "error-assunto" : undefined}
                />
                {errors.assunto && (
                  <span id="error-assunto" className={styles.errorMsg}>
                    {errors.assunto}
                  </span>
                )}
              </div>

              {/* Mensagem */}
              <div className={styles.formGroup}>
                <label htmlFor="form-mensagem" className={styles.label}>
                  Sua Mensagem
                  <span className={styles.required} aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea
                  id="form-mensagem"
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  className={`${styles.textarea} ${errors.mensagem ? styles.inputInvalid : ""}`}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.mensagem}
                  aria-describedby={errors.mensagem ? "error-mensagem" : undefined}
                />
                {errors.mensagem && (
                  <span id="error-mensagem" className={styles.errorMsg}>
                    {errors.mensagem}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
                style={{ alignSelf: "flex-start", marginTop: "1rem" }}
              >
                {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
