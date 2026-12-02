"use client";

import { FormEvent, useState } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { businessInfo, hoursSummary, staff } from "@/data/business";
import {
  addressLines,
  mapsEmbedUrl,
  mapsUrl,
  telHref,
  whatsappHref,
} from "@/lib/site";
import { fieldClass, goldButton } from "@/lib/styles";

export default function ContatoPage() {
  const address = addressLines();
  const hours = hoursSummary();
  const barber = staff[0];
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nome = String(data.get("nome") || "").trim();
    const mensagem = String(data.get("mensagem") || "").trim();
    const telefone = String(data.get("telefone") || "").trim();
    const texto = [
      "Olá! Mensagem pelo site da MK Barbearia.",
      nome && `Nome: ${nome}`,
      telefone && `Telefone: ${telefone}`,
      mensagem,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappHref(texto), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <div className="bg-[#050505]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
        <h1 className="font-serif text-4xl text-[#f6f1e7] sm:text-5xl">Contato</h1>
        <p className="mt-3 max-w-2xl text-[#c8c8c8]">
          Ligue, chame no WhatsApp ou venha até a barbearia. A mensagem do formulário abre no WhatsApp — o site não guarda o que você escreve.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a href={telHref(businessInfo.phone)} className="rounded-2xl border border-white/10 p-4 hover:border-[#e8bc5c]/50">
            <Phone className="size-5 text-[#e8bc5c]" aria-hidden />
            <p className="mt-3 text-xs tracking-[0.14em] text-[#9c9c9c] uppercase">Barbearia</p>
            <p className="mt-1 text-lg text-[#f6f1e7]">{businessInfo.phone}</p>
          </a>
          <a href={telHref(barber.phone)} className="rounded-2xl border border-white/10 p-4 hover:border-[#e8bc5c]/50">
            <Phone className="size-5 text-[#c8c8c8]" aria-hidden />
            <p className="mt-3 text-xs tracking-[0.14em] text-[#9c9c9c] uppercase">Marcos</p>
            <p className="mt-1 text-lg text-[#f6f1e7]">{barber.phone}</p>
          </a>
          <a
            href={whatsappHref("Olá! Vim pelo site da MK Barbearia.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/10 p-4 hover:border-[#e8bc5c]/50"
          >
            <MessageCircle className="size-5 text-[#e8bc5c]" aria-hidden />
            <p className="mt-3 text-xs tracking-[0.14em] text-[#9c9c9c] uppercase">WhatsApp</p>
            <p className="mt-1 text-lg text-[#f6f1e7]">Chamar agora</p>
          </a>
          <a href={`mailto:${businessInfo.email}`} className="rounded-2xl border border-white/10 p-4 hover:border-[#e8bc5c]/50">
            <Mail className="size-5 text-[#e8bc5c]" aria-hidden />
            <p className="mt-3 text-xs tracking-[0.14em] text-[#9c9c9c] uppercase">E-mail</p>
            <p className="mt-1 text-sm break-all text-[#f6f1e7]">{businessInfo.email}</p>
          </a>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <form onSubmit={onSubmit} className="rounded-2xl border border-white/10 p-5" noValidate={false}>
            <h2 className="font-serif text-2xl text-[#f6f1e7]">Enviar mensagem</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="nome" className="mb-1 block text-sm text-[#c8c8c8]">
                  Nome
                </label>
                <input id="nome" name="nome" required autoComplete="name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="telefone" className="mb-1 block text-sm text-[#c8c8c8]">
                  Telefone
                </label>
                <input
                  id="telefone"
                  name="telefone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="mensagem" className="mb-1 block text-sm text-[#c8c8c8]">
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  required
                  rows={5}
                  className={`${fieldClass} min-h-32 py-3`}
                />
              </div>
              <button type="submit" className={`${goldButton} w-full`}>
                <MessageCircle className="size-5" aria-hidden />
                Enviar pelo WhatsApp
              </button>
              {sent && (
                <p className="text-sm text-[#c8c8c8]" role="status">
                  Se o WhatsApp não abriu, use o botão Chamar agora acima.
                </p>
              )}
            </div>
          </form>

          <div>
            <h2 className="font-serif text-2xl text-[#f6f1e7]">Localização</h2>
            <p className="mt-2 text-[#d7d7d7]">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.line3}
            </p>
            <a
              href={mapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-[#e8bc5c]"
            >
              <MapPin className="size-4" aria-hidden />
              Como chegar
            </a>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Mapa da MK Barbearia"
                src={mapsEmbedUrl()}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <h3 className="mt-6 flex items-center gap-2 text-sm font-semibold tracking-[0.16em] text-[#e8bc5c] uppercase">
              <Clock className="size-4" aria-hidden />
              Horários
            </h3>
            <ul className="mt-2 text-sm text-[#d7d7d7]">
              {hours.map((item) => (
                <li key={item.label} className="flex justify-between gap-4 border-b border-white/10 py-2">
                  <span>{item.label}</span>
                  <span className="text-[#f6f1e7]">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
