import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Telefone, WhatsApp, e-mail e endereço da MK Barbearia no Planalto Verde, Ribeirão Preto.",
  alternates: { canonical: "/contato" },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
