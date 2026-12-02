"use client";

import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { formatPrice, services } from "@/data/business";
import { goldButton } from "@/lib/styles";

export function QuickBookingSection() {
  return (
    <section className="bg-[#050505] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center font-serif text-4xl text-[#f6f1e7]">Agende agora</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-[#c8c8c8]">
          O horário é com o Marcos. Escolha o serviço para abrir a agenda.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id} className="rounded-2xl border border-white/10 p-5">
              <h3 className="text-lg font-semibold text-[#f6f1e7]">{service.name}</h3>
              <p className="mt-2 text-sm text-[#c8c8c8]">{service.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-sm text-[#c8c8c8]">
                  <Clock className="size-4" aria-hidden />
                  {service.duration} min
                </span>
                <span className="text-xl font-semibold text-[#e8bc5c]">
                  {formatPrice(service.price)}
                </span>
              </div>
              <Link href={`/agendamento?service=${service.id}`} className={`${goldButton} mt-4 w-full`}>
                <Calendar className="size-4" aria-hidden />
                Agendar
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
