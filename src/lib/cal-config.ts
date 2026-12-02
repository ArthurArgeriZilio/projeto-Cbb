/**
 * Agendamento externo (Cal.com), incorporado no site.
 * O username padrão é o que já estava configurado no projeto.
 * Troque com NEXT_PUBLIC_CAL_USERNAME ou NEXT_PUBLIC_CAL_URL no build.
 * Não guarde chaves de API aqui.
 */

const DEFAULT_USERNAME = "arthur-argeri-gz0ern";

export const calConfig = {
  username: process.env.NEXT_PUBLIC_CAL_USERNAME || DEFAULT_USERNAME,
  theme: "dark" as const,
  locale: "pt-BR",
};

const KNOWN_SLUGS: Record<string, string> = {
  corte: "corte-masculino",
  barba: "barba",
  "corte-barba": "corte-barba",
  corteBarba: "corte-barba",
  sobrancelha: "sobrancelha",
};

export function normalizeServiceId(value: string | null | undefined) {
  if (!value) return null;
  if (value === "corteBarba") return "corte-barba";
  if (value in KNOWN_SLUGS || value === "luzes") return value;
  return null;
}

function slugFor(serviceId: string | null) {
  if (!serviceId) return null;
  if (serviceId === "luzes") {
    return process.env.NEXT_PUBLIC_CAL_SLUG_LUZES || null;
  }
  return KNOWN_SLUGS[serviceId] ?? null;
}

export function schedulingUrl(serviceId?: string | null) {
  const configured = process.env.NEXT_PUBLIC_CAL_URL?.replace(/\/$/, "");
  const base = configured || `https://cal.com/${calConfig.username}`;
  const useServiceSlugs = process.env.NEXT_PUBLIC_CAL_USE_SERVICE_SLUGS === "true";
  const slug = useServiceSlugs ? slugFor(serviceId ?? null) : null;
  const page = slug ? `${base}/${slug}` : base;
  const params = new URLSearchParams({
    embed: "true",
    theme: "dark",
    layout: "month_view",
  });

  return {
    external: page,
    embed: `${page}?${params.toString()}`,
  };
}

export function getCalLink(service?: string) {
  return schedulingUrl(service).external;
}
