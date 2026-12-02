export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  category: "cut" | "beard" | "treatment" | "combo";
  /** Slug do event type no Cal.com. null abre a agenda geral. */
  calSlug: string | null;
}

export interface Staff {
  id: string;
  name: string;
  phone: string;
  specialties?: string[];
  avatar?: string;
  rating?: number;
  experience?: string;
}

export interface DayHours {
  open: string;
  close: string;
  closed: boolean;
}

export const services: Service[] = [
  {
    id: "corte",
    name: "Corte Masculino",
    description: "Corte moderno e personalizado para seu estilo",
    duration: 45,
    price: 35,
    category: "cut",
    calSlug: "corte-masculino",
  },
  {
    id: "barba",
    name: "Barba",
    description: "Aparar e modelar a barba com precisão",
    duration: 30,
    price: 30,
    category: "beard",
    calSlug: "barba",
  },
  {
    id: "corte-barba",
    name: "Corte + Barba",
    description: "Combo completo para um visual impecável",
    duration: 75,
    price: 60,
    category: "combo",
    calSlug: "corte-barba",
  },
  {
    id: "sobrancelha",
    name: "Sobrancelha",
    description: "Design e aparar das sobrancelhas",
    duration: 15,
    price: 15,
    category: "treatment",
    calSlug: "sobrancelha",
  },
  {
    id: "luzes",
    name: "Luzes",
    description: "Luzes e mechas para um visual moderno",
    duration: 90,
    price: 80,
    category: "treatment",
    calSlug: null,
  },
];

/** Único barbeiro da casa. Telefone já constava na página de agendamento. */
export const staff: Staff[] = [
  {
    id: "marcos",
    name: "Marcos",
    phone: "(16) 99637-0028",
  },
];

export const businessHours: Record<string, DayHours> = {
  monday: { open: "09:00", close: "19:00", closed: false },
  tuesday: { open: "09:00", close: "19:00", closed: false },
  wednesday: { open: "09:00", close: "19:00", closed: false },
  thursday: { open: "09:00", close: "19:00", closed: false },
  friday: { open: "09:00", close: "19:00", closed: false },
  saturday: { open: "08:00", close: "17:00", closed: false },
  sunday: { open: "00:00", close: "00:00", closed: true },
};

export const weekdayOrder = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export const weekdayLabels: Record<(typeof weekdayOrder)[number], string> = {
  monday: "Segunda",
  tuesday: "Terça",
  wednesday: "Quarta",
  thursday: "Quinta",
  friday: "Sexta",
  saturday: "Sábado",
  sunday: "Domingo",
};

/**
 * Dados de contato que já existiam no repositório.
 * E-mail e redes ainda usam os endereços anteriores — o dono confirma no README.
 */
export const businessInfo = {
  name: "MK Barbearia",
  shortName: "MK Barbearia",
  description:
    "Barbearia em Ribeirão Preto. Agende horário com o Marcos para corte, barba e tratamentos.",
  address: {
    street: "R. Genoveva Onófre Barban, 892",
    neighborhood: "Planalto Verde",
    city: "Ribeirão Preto",
    state: "SP",
    zipCode: "14056-340",
  },
  phone: "(16) 99396-3867",
  email: "contato@domluisbarbearia.com",
  social: {
    instagramUrl: "https://www.instagram.com/domluis_barbearia",
    instagramHandle: "@domluis_barbearia",
    facebookUrl: "https://facebook.com/domluisbarbearia",
    whatsapp: "5516993963867",
  },
};

export function formatPrice(price: number) {
  return `R$ ${price.toLocaleString("pt-BR")}`;
}

export function formatHour(value: string) {
  const [hour, minute] = value.split(":");
  if (minute === "00") return `${Number(hour)}h`;
  return `${Number(hour)}h${minute}`;
}

export function hoursSummary() {
  const week = businessHours.monday;
  const saturday = businessHours.saturday;
  const sunday = businessHours.sunday;
  return [
    {
      label: "Segunda a sexta",
      value: `${formatHour(week.open)} às ${formatHour(week.close)}`,
    },
    {
      label: "Sábado",
      value: `${formatHour(saturday.open)} às ${formatHour(saturday.close)}`,
    },
    {
      label: "Domingo",
      value: sunday.closed ? "Fechado" : `${formatHour(sunday.open)} às ${formatHour(sunday.close)}`,
    },
  ];
}
