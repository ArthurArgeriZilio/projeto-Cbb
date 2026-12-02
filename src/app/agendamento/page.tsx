"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CalEmbed } from "@/components/booking/cal-embed";
import { services } from "@/data/business";
import { normalizeServiceId } from "@/lib/cal-config";

function AgendamentoContent() {
  const params = useSearchParams();
  const requested = normalizeServiceId(params.get("service"));
  const selected = useMemo(() => {
    if (!requested) return null;
    return services.find((service) => service.id === requested) ?? null;
  }, [requested]);

  const chips = [
    { id: null as string | null, label: "Ver agenda" },
    ...services.map((service) => ({ id: service.id, label: service.name })),
  ];

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 pt-4 pb-3">
      <header className="shrink-0">
        <h1 className="font-serif text-3xl text-[#f6f1e7] sm:text-4xl">
          Agendar com Marcos
        </h1>
        <p className="mt-1 text-sm text-[#c8c8c8]">
          {selected
            ? `${selected.name} · ${selected.duration} min`
            : "Escolha um serviço ou veja a agenda completa."}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 pb-3">
          {chips.map((chip) => {
            const active = chip.id === (selected?.id ?? null);
            const href = chip.id ? `/agendamento?service=${chip.id}` : "/agendamento";
            return (
              <Link
                key={chip.label}
                href={href}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold ${
                  active
                    ? "bg-[#e8bc5c] text-[#14120c]"
                    : "border border-white/15 text-[#f6f1e7]"
                }`}
              >
                {chip.label}
              </Link>
            );
          })}
        </div>
      </header>
      <CalEmbed
        serviceId={selected?.id}
        title={
          selected
            ? `Agenda de ${selected.name} com Marcos`
            : "Agenda da MK Barbearia com Marcos"
        }
      />
    </div>
  );
}

export default function AgendamentoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center text-[#c8c8c8]">
          Carregando agenda…
        </div>
      }
    >
      <AgendamentoContent />
    </Suspense>
  );
}
