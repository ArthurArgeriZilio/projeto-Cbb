"use client";

import { useEffect, useState } from "react";
import { Calendar, ExternalLink, Loader2 } from "lucide-react";
import { schedulingUrl } from "@/lib/cal-config";

interface CalEmbedProps {
  serviceId?: string | null;
  title?: string;
}

export function CalEmbed({ serviceId, title = "Agenda da MK Barbearia" }: CalEmbedProps) {
  const { embed, external } = schedulingUrl(serviceId);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [embed]);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[#c8c8c8]">Agenda online</p>
        <a
          href={external}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#e8bc5c] underline-offset-4 hover:underline"
        >
          Abrir agenda em nova aba
          <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>

      <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-2xl border border-white/10 bg-black">
        {!loaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black text-[#c8c8c8]">
            <Loader2 className="size-8 animate-spin text-[#e8bc5c]" aria-hidden />
            <p>Carregando agenda…</p>
          </div>
        )}
        <iframe
          key={embed}
          src={embed}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          onLoad={() => setLoaded(true)}
        />
      </div>

      <noscript>
        <a href={external}>Abrir a agenda da MK Barbearia</a>
      </noscript>
    </div>
  );
}

export function CalEmbedFallback({ serviceId }: { serviceId?: string | null }) {
  const { external } = schedulingUrl(serviceId);
  return (
    <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/20 p-6 text-center">
      <Calendar className="size-10 text-[#e8bc5c]" aria-hidden />
      <p className="text-[#f6f1e7]">A agenda abre em outra aba neste navegador.</p>
      <a
        href={external}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e8bc5c] px-5 font-semibold text-[#14120c]"
      >
        Abrir agenda
        <ExternalLink className="size-4" aria-hidden />
      </a>
    </div>
  );
}
