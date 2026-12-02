import Link from "next/link";
import { goldButton } from "@/lib/styles";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold tracking-[0.2em] text-[#e8bc5c] uppercase">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl text-[#f6f1e7]">
        Página não encontrada
      </h1>
      <p className="mt-3 max-w-sm text-[#c8c8c8]">
        Esse endereço não existe. Volte ao início ou agende um horário.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
        <Link href="/" className={goldButton}>
          Ir para o início
        </Link>
        <Link href="/agendamento" className="inline-flex min-h-12 items-center justify-center text-[#e8bc5c] underline-offset-4 hover:underline">
          Agendar
        </Link>
      </div>
    </div>
  );
}
