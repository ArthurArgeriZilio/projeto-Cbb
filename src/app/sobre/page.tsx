import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, MapPin, Scissors } from "lucide-react";
import { businessInfo, hoursSummary, staff } from "@/data/business";
import { addressLines, mapsUrl, telHref } from "@/lib/site";
import { goldButton } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "A MK Barbearia fica no Planalto Verde, em Ribeirão Preto. O atendimento é com o Marcos.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  const address = addressLines();
  const barber = staff[0];
  const hours = hoursSummary();

  return (
    <div className="bg-[#050505]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#e8bc5c] uppercase">
          A casa
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#f6f1e7] sm:text-5xl">
          Sobre a MK Barbearia
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#d7d7d7] sm:text-lg">
          A MK Barbearia fica no {businessInfo.address.neighborhood}, em{" "}
          {businessInfo.address.city}. O atendimento é com o {barber.name}: corte,
          barba e os outros serviços da casa, com horário marcado por aqui.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <article className="rounded-2xl border border-white/10 p-5">
            <Scissors className="size-6 text-[#e8bc5c]" aria-hidden />
            <h2 className="mt-3 font-serif text-2xl text-[#f6f1e7]">O Marcos</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#c8c8c8]">
              Um barbeiro. Sem fila de escolha de profissional: o horário é direto com ele.
            </p>
            <a href={telHref(barber.phone)} className="mt-3 inline-flex min-h-11 items-center text-[#e8bc5c]">
              {barber.phone}
            </a>
          </article>
          <article className="rounded-2xl border border-white/10 p-5">
            <MapPin className="size-6 text-[#e8bc5c]" aria-hidden />
            <h2 className="mt-3 font-serif text-2xl text-[#f6f1e7]">Endereço</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#c8c8c8]">
              {address.line1}
              <br />
              {address.line2}
            </p>
            <a
              href={mapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center text-[#e8bc5c]"
            >
              Abrir no mapa
            </a>
          </article>
        </div>

        <h2 className="mt-10 font-serif text-2xl text-[#f6f1e7]">Horários</h2>
        <ul className="mt-3 divide-y divide-white/10 text-sm text-[#d7d7d7]">
          {hours.map((item) => (
            <li key={item.label} className="flex justify-between gap-4 py-3">
              <span>{item.label}</span>
              <span className="text-[#f6f1e7]">{item.value}</span>
            </li>
          ))}
        </ul>

        <Link href="/agendamento" className={`${goldButton} mt-8 w-full sm:w-auto`}>
          <Calendar className="size-5" aria-hidden />
          Agendar com Marcos
        </Link>
      </div>
    </div>
  );
}
