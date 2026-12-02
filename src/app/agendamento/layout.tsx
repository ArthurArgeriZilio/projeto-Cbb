import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agendar",
  description:
    "Agende horário com o Marcos na MK Barbearia, em Ribeirão Preto. A agenda abre aqui na página.",
  alternates: { canonical: "/agendamento" },
};

export default function AgendamentoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
  );
}
