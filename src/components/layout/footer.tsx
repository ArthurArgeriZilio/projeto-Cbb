"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { businessInfo, hoursSummary, staff } from "@/data/business";
import { addressLines, mapsUrl, publicAsset, telHref } from "@/lib/site";

export function Footer() {
  const path = usePathname() || "/";
  if (path.startsWith("/agendamento")) return null;

  const address = addressLines();
  const hours = hoursSummary();
  const barber = staff[0];

  return (
    <footer className="border-t border-white/10 bg-black text-[#f6f1e7]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src={publicAsset("/logo.png")} alt="" width={56} height={56} className="h-14 w-14" />
            <span className="font-serif text-2xl">
              <span className="text-[#e8bc5c]">MK</span> Barbearia
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c8c8c8]">
            {businessInfo.description}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={businessInfo.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da MK Barbearia"
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-[#f6f1e7] hover:border-[#e8bc5c] hover:text-[#e8bc5c]"
            >
              <Instagram className="size-5" />
            </a>
            <a
              href={businessInfo.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da MK Barbearia"
              className="flex size-11 items-center justify-center rounded-full border border-white/15 text-[#f6f1e7] hover:border-[#e8bc5c] hover:text-[#e8bc5c]"
            >
              <Facebook className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] text-[#e8bc5c] uppercase">
            Contato
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-[#d7d7d7]">
            <li>
              <a href={mapsUrl()} className="inline-flex gap-3 hover:text-[#e8bc5c]">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[#e8bc5c]" aria-hidden />
                <span>
                  {address.line1}
                  <br />
                  {address.line2}
                </span>
              </a>
            </li>
            <li>
              <a href={telHref(businessInfo.phone)} className="inline-flex items-center gap-3 hover:text-[#e8bc5c]">
                <Phone className="size-5 shrink-0 text-[#e8bc5c]" aria-hidden />
                {businessInfo.phone}
              </a>
            </li>
            <li>
              <a href={telHref(barber.phone)} className="inline-flex items-center gap-3 hover:text-[#e8bc5c]">
                <Phone className="size-5 shrink-0 text-[#c8c8c8]" aria-hidden />
                Marcos: {barber.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${businessInfo.email}`} className="inline-flex items-center gap-3 break-all hover:text-[#e8bc5c]">
                <Mail className="size-5 shrink-0 text-[#e8bc5c]" aria-hidden />
                {businessInfo.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.16em] text-[#e8bc5c] uppercase">
            Horários
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[#d7d7d7]">
            {hours.map((item) => (
              <li key={item.label} className="flex justify-between gap-4">
                <span>{item.label}</span>
                <span className="text-[#f6f1e7]">{item.value}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/agendamento"
            className="mt-6 inline-flex min-h-12 items-center text-sm font-semibold text-[#e8bc5c] underline-offset-4 hover:underline"
          >
            Agendar com o Marcos
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-[#9c9c9c]">
        © {new Date().getFullYear()} MK Barbearia. Todos os direitos reservados.
      </div>
    </footer>
  );
}
