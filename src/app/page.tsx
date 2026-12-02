import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin, MessageCircle, Phone, Scissors } from "lucide-react";
import {
  businessInfo,
  formatPrice,
  hoursSummary,
  services,
  staff,
} from "@/data/business";
import {
  addressLines,
  defaultWhatsappMessage,
  mapsEmbedUrl,
  mapsUrl,
  publicAsset,
  telHref,
  whatsappHref,
} from "@/lib/site";
import { goldButton, silverButton } from "@/lib/styles";

export default function HomePage() {
  const address = addressLines();
  const hours = hoursSummary();
  const barber = staff[0];

  return (
    <div className="bg-[#050505]">
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:py-16 lg:grid-cols-[auto_1fr] lg:gap-14">
        <Image
          src={publicAsset("/logo.png")}
          alt=""
          width={280}
          height={280}
          priority
          className="mx-auto h-44 w-44 sm:h-56 sm:w-56 lg:h-64 lg:w-64"
        />
        <div className="text-center lg:text-left">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#c8c8c8] uppercase">
            {businessInfo.address.city}/{businessInfo.address.state}
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-none text-[#f6f1e7] sm:text-6xl">
            <span className="text-[#e8bc5c]">MK</span> Barbearia
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#d7d7d7] sm:text-lg lg:mx-0">
            Corte, barba e cuidados com o Marcos. Escolha o serviço e marque o horário aqui mesmo.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link href="/agendamento" className={goldButton}>
              <Calendar className="size-5" aria-hidden />
              Agendar horário
            </Link>
            <a
              href={whatsappHref(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={silverButton}
            >
              <MessageCircle className="size-5" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="servicos" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl text-[#f6f1e7] sm:text-4xl">Serviços</h2>
              <p className="mt-2 text-sm text-[#c8c8c8]">Preços e duração de cada atendimento.</p>
            </div>
            <Scissors className="hidden size-8 text-[#e8bc5c] sm:block" aria-hidden />
          </div>
          <ul className="grid gap-3 lg:grid-cols-2">
            {services.map((service) => (
              <li
                key={service.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[#f6f1e7]">{service.name}</h3>
                  <p className="shrink-0 text-lg font-semibold text-[#e8bc5c]">
                    {formatPrice(service.price)}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#c8c8c8]">
                  {service.description}
                  <span className="text-[#9c9c9c]"> · {service.duration} min</span>
                </p>
                <Link
                  href={`/agendamento?service=${service.id}`}
                  className={`${goldButton} mt-4 w-full sm:w-auto`}
                  aria-label={`Agendar ${service.name}`}
                >
                  <Calendar className="size-4" aria-hidden />
                  Agendar
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10" aria-labelledby="barbeiro-titulo">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <h2 id="barbeiro-titulo" className="font-serif text-3xl text-[#f6f1e7] sm:text-4xl">
            Barbeiro
          </h2>
          <div className="mt-6 max-w-xl rounded-2xl border border-[#e8bc5c]/30 bg-[#e8bc5c]/5 p-5">
            <div className="flex items-center gap-4">
              <div
                className="flex size-16 shrink-0 items-center justify-center rounded-full border border-[#e8bc5c]/50 font-serif text-2xl text-[#e8bc5c]"
                aria-hidden
              >
                M
              </div>
              <div>
                <h3 className="font-serif text-2xl text-[#f6f1e7]">{barber.name}</h3>
                <p className="text-sm text-[#c8c8c8]">Atendimento na MK Barbearia</p>
                <a
                  href={telHref(barber.phone)}
                  className="mt-1 inline-flex min-h-11 items-center gap-2 text-[#e8bc5c]"
                >
                  <Phone className="size-4" aria-hidden />
                  {barber.phone}
                </a>
              </div>
            </div>
            <Link href="/agendamento" className={`${goldButton} mt-5 w-full`}>
              <Calendar className="size-5" aria-hidden />
              Agendar com Marcos
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10" aria-labelledby="local-titulo">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-2">
          <div>
            <h2 id="local-titulo" className="font-serif text-3xl text-[#f6f1e7] sm:text-4xl">
              Onde estamos
            </h2>
            <address className="mt-4 text-base leading-relaxed text-[#d7d7d7] not-italic">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.line3}
            </address>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={mapsUrl()} target="_blank" rel="noopener noreferrer" className={goldButton}>
                <MapPin className="size-5" aria-hidden />
                Como chegar
              </a>
              <a href={telHref(businessInfo.phone)} className={silverButton}>
                <Phone className="size-5" aria-hidden />
                {businessInfo.phone}
              </a>
            </div>

            <h3 className="mt-8 flex items-center gap-2 text-sm font-semibold tracking-[0.16em] text-[#e8bc5c] uppercase">
              <Clock className="size-4" aria-hidden />
              Horários
            </h3>
            <ul className="mt-3 max-w-sm space-y-2 text-sm text-[#d7d7d7]">
              {hours.map((item) => (
                <li key={item.label} className="flex justify-between gap-4 border-b border-white/10 py-2">
                  <span>{item.label}</span>
                  <span className="text-[#f6f1e7]">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Mapa da MK Barbearia"
              src={mapsEmbedUrl()}
              className="h-64 w-full border-0 sm:h-80 lg:h-full lg:min-h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
