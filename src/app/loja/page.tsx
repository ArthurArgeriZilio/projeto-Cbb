"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/site";
import { goldButton } from "@/lib/styles";

const products = [
  {
    id: 1,
    name: "Pomada Modeladora Premium",
    description: "Fixação forte e brilho natural para penteados duradouros",
    price: "R$ 45,90",
    category: "Cabelo",
  },
  {
    id: 2,
    name: "Óleo para Barba Hidratante",
    description: "Hidrata e amacia os pelos da barba, com fragrância masculina",
    price: "R$ 32,90",
    category: "Barba",
  },
  {
    id: 3,
    name: "Shampoo Masculino Fortalecedor",
    description: "Limpa profundamente e fortalece os fios do cabelo",
    price: "R$ 28,90",
    category: "Cabelo",
  },
  {
    id: 4,
    name: "Balm Pós-Barba Calmante",
    description: "Acalma e hidrata a pele após o barbear",
    price: "R$ 38,90",
    category: "Barba",
  },
  {
    id: 5,
    name: "Cera Modeladora Matte",
    description: "Efeito fosco e modelagem flexível para cabelos modernos",
    price: "R$ 42,90",
    category: "Cabelo",
  },
  {
    id: 6,
    name: "Kit Cuidados Completo",
    description: "Kit com shampoo, pomada e óleo para barba",
    price: "R$ 89,90",
    originalPrice: "R$ 107,70",
    category: "Kit",
    isPromo: true,
  },
];

const categories = ["Todos", "Cabelo", "Barba", "Kit"];

export default function LojaPage() {
  const [category, setCategory] = useState("Todos");
  const visible = products.filter(
    (product) => category === "Todos" || product.category === category
  );

  return (
    <div className="bg-[#050505]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-16">
        <h1 className="font-serif text-4xl text-[#f6f1e7] sm:text-5xl">Loja</h1>
        <p className="mt-3 max-w-2xl text-[#c8c8c8]">
          Produtos que já estavam no catálogo da casa. Não há carrinho: o pedido abre uma conversa no WhatsApp.
        </p>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Categorias">
          {categories.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(item)}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold ${
                  active
                    ? "bg-[#e8bc5c] text-[#14120c]"
                    : "border border-white/15 text-[#f6f1e7]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <li key={product.id} className="flex flex-col rounded-2xl border border-white/10 p-5">
              <p className="text-xs tracking-[0.14em] text-[#e8bc5c] uppercase">
                {product.category}
                {product.isPromo ? " · Promoção" : ""}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-[#f6f1e7]">{product.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#c8c8c8]">
                {product.description}
              </p>
              <p className="mt-4 text-xl font-semibold text-[#e8bc5c]">
                {product.originalPrice && (
                  <span className="mr-2 text-sm font-normal text-[#9c9c9c] line-through">
                    {product.originalPrice}
                  </span>
                )}
                {product.price}
              </p>
              <a
                href={whatsappHref(
                  `Olá! Tenho interesse em ${product.name} (${product.price}) na MK Barbearia.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`${goldButton} mt-4 w-full`}
              >
                <MessageCircle className="size-5" aria-hidden />
                Pedir no WhatsApp
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
