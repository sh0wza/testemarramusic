"use client";
import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    nome: "",
    artista: "",
    telefone: "",
    projeto: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Integrate your backend/email service here
    console.log("Form submitted:", form);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="text-center py-10">
        <p className="text-white font-monument text-lg" style={{ fontFamily: "var(--font-monument)" }}>
          Mensagem enviada! Em breve entraremos em contato.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      <input
        className="form-input"
        type="text"
        name="nome"
        placeholder="Qual o seu nome?"
        value={form.nome}
        onChange={handleChange}
        required
      />
      <input
        className="form-input"
        type="text"
        name="artista"
        placeholder="Qual é o nome do seu artista?"
        value={form.artista}
        onChange={handleChange}
        required
      />
      <input
        className="form-input"
        type="tel"
        name="telefone"
        placeholder="Qual o seu número pra contato?"
        value={form.telefone}
        onChange={handleChange}
        required
        inputMode="numeric"
      />
      <textarea
        className="form-input resize-none"
        name="projeto"
        placeholder="Fale sobre seu projeto"
        rows={4}
        value={form.projeto}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        className="border border-white text-white bg-transparent px-6 py-3 text-sm uppercase font-semibold tracking-wider rounded-full transition-all hover:bg-white hover:text-black cursor-pointer"
        style={{ fontFamily: "var(--font-montserrat)" }}
      >
        Quero receber o contato da marra
      </button>
    </form>
  );
}
