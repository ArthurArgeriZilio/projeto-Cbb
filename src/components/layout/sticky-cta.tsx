"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { businessInfo } from "@/data/business";
import { defaultWhatsappMessage, telHref, whatsappHref } from "@/lib/site";

export function StickyCta() {
  const path = usePathname() || "/";
  if (path.startsWith("/agendamento")) return null;

  return (
    <>
      <div
        className="h-[calc(4.75rem+env(safe-area-inset-bottom))] md:hidden"
        aria-hidden
      />
      <nav
        aria-label="Ações rápidas"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/92 px-3 pt-2 backdrop-blur-md md:hidden"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-lg gap-2">
          <Link
            href="/agendamento"
            className="flex min-h-12 flex-[1.4] flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#e8bc5c] px-2 text-[#14120c]"
          >
            <Calendar className="size-5" aria-hidden />
            <span className="text-xs font-bold">Agendar</span>
          </Link>
          <a
            href={whatsappHref(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl border border-white/15 bg-white/5 text-[#f6f1e7]"
          >
            <MessageCircle className="size-5" aria-hidden />
            <span className="text-xs font-semibold">WhatsApp</span>
          </a>
          <a
            href={telHref(businessInfo.phone)}
            className="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl border border-white/15 bg-white/5 text-[#f6f1e7]"
          >
            <Phone className="size-5" aria-hidden />
            <span className="text-xs font-semibold">Ligar</span>
          </a>
        </div>
      </nav>
    </>
  );
}
