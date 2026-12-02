"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { publicAsset } from "@/lib/site";
import { goldButton } from "@/lib/styles";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre" },
  { href: "/loja", label: "Loja" },
  { href: "/contato", label: "Contato" },
];

function normalize(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = normalize(usePathname() || "/");

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8bc5c]"
          aria-label="MK Barbearia, página inicial"
        >
          <Image
            src={publicAsset("/logo.png")}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0"
          />
          <span className="truncate font-serif text-lg leading-none text-[#f6f1e7]">
            <span className="text-[#e8bc5c]">MK</span> Barbearia
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Principal">
          {navItems.map((item) => {
            const target = item.href.split("#")[0] || "/";
            const active = normalize(target) === pathname && !item.href.includes("#");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8bc5c] ${
                  active ? "text-[#e8bc5c]" : "text-[#d7d7d7] hover:text-[#e8bc5c]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/agendamento" className={cn(goldButton, "hidden h-11 px-4 lg:inline-flex")}>
            <Calendar className="h-4 w-4" aria-hidden />
            Agendar
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="size-11 text-[#f6f1e7] hover:bg-white/10 lg:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full border-white/10 bg-[#0b0b0b] text-[#f6f1e7] sm:max-w-sm"
            >
              <SheetHeader className="pr-12 text-left">
                <SheetTitle className="font-serif text-xl text-[#f6f1e7]">
                  <span className="text-[#e8bc5c]">MK</span> Barbearia
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="Menu">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center rounded-xl px-3 text-lg text-[#f6f1e7] hover:bg-white/5"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/agendamento"
                  onClick={() => setOpen(false)}
                  className={`${goldButton} mt-4`}
                >
                  <Calendar className="h-5 w-5" aria-hidden />
                  Agendar horário
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
