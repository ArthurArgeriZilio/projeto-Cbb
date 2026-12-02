import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loja",
  description:
    "Produtos de cabelo e barba da MK Barbearia. O pedido é combinado pelo WhatsApp.",
  alternates: { canonical: "/loja" },
};

export default function LojaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
