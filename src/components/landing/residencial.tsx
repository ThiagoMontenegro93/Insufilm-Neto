import { AppWindow, ArrowUpRight, PaintRoller, ShieldCheck, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { LinkWhatsapp } from "@/components/ui/link-whatsapp";

type Item = { icone: LucideIcon; titulo: string; destaque: string; pontos: string[]; mensagem: string };

/** Os quatro produtos da arte "Casa / Residencial", com os mesmos títulos e tópicos. */
const ITENS: Item[] = [
  {
    icone: ShieldCheck,
    titulo: "Antivandalismo residencial",
    destaque: "PS8",
    pontos: ["Vidro trinca mas segura os cacos", "Proteção contra invasão"],
    mensagem: "Olá, Aplik Films! Quero orçamento de película antivandalismo PS8 para minha casa.",
  },
  {
    icone: Sun,
    titulo: "Proteção solar",
    destaque: "UV 99%",
    pontos: ["Reduz calor e conta de luz", "Bloqueia 99% dos raios UV"],
    mensagem: "Olá, Aplik Films! Quero orçamento de película de proteção solar UV para minha casa.",
  },
  {
    icone: PaintRoller,
    titulo: "Decorativo",
    destaque: "sem obra",
    pontos: ["Parede mármore", "Geladeira", "Armários", "Box espelhado"],
    mensagem: "Olá, Aplik Films! Quero orçamento de envelopamento decorativo sem obra.",
  },
  {
    icone: AppWindow,
    titulo: "Insulfilm residencial",
    destaque: "G5/G20",
    pontos: ["Privacidade", "Visão discreta, elegância moderna"],
    mensagem: "Olá, Aplik Films! Quero orçamento de insulfilm residencial G5/G20.",
  },
];

/**
 * Seção "Casa / Residencial" no formato da arte oficial: faixa de foto com o título
 * e quatro cartões de ícone em círculo, cada um abrindo o WhatsApp com o pedido pronto.
 */
export function CasaResidencial() {
  return (
    <section id="residencial" className="scroll-mt-20 bg-fundo">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-20 sm:px-6 md:py-24">
        <div className="flex flex-col gap-3 text-center">
          <span className="rotulo text-ouro">Para a sua casa</span>
          <h2 className="font-sans text-[clamp(1.6rem,4.2vw,2.9rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-tx">
            Casa / Residencial <span className="text-ouro">·</span> <em className="not-italic text-ouro">Proteção &amp; conforto premium</em>
          </h2>
        </div>

        <div className="relative overflow-hidden rounded-[22px] border border-linha/[0.08] shadow-[0_30px_60px_-36px_rgb(var(--sombra)/0.6)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/arte-casa-interior.webp"
            alt="Sala integrada com cozinha, parede de mármore e geladeira preta envelopada, aberta para a área externa por portas de vidro"
            loading="lazy"
            className="h-44 w-full object-cover sm:h-64 md:h-72"
          />
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {ITENS.map((it) => (
            <li key={it.titulo} className="revelar">
              <LinkWhatsapp
                texto={it.mensagem}
                className="cartao-tema group flex h-full items-center gap-5 rounded-[20px] border bg-sup p-5 transition-[border-color,transform,box-shadow] duration-300 ease-saida hover:-translate-y-0.5 hover:border-ouro/50 hover:shadow-[0_24px_50px_-30px_rgb(var(--sombra)/0.6)] sm:p-6"
              >
                <span className="icone-marca grid h-16 w-16 shrink-0 place-items-center rounded-full sm:h-[4.5rem] sm:w-[4.5rem]">
                  <it.icone className="h-8 w-8" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="font-sans text-[1.05rem] font-extrabold uppercase leading-tight text-tx sm:text-[1.2rem]">
                    {it.titulo} <span className="text-ouro">{it.destaque}</span>
                  </span>
                  <span className="flex flex-wrap gap-x-4 gap-y-0.5 text-[14px] leading-snug text-tx3">
                    {it.pontos.map((p) => (
                      <span key={p} className="before:mr-1.5 before:text-ouro before:content-['•']">
                        {p}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-linha/15 text-tx transition-colors group-hover:border-transparent group-hover:bg-[#e10914] group-hover:text-white sm:grid" aria-hidden>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </LinkWhatsapp>
            </li>
          ))}
        </ul>
        <p className="text-center text-[13px] text-tx4">Toque em um item e a mensagem já vai pronta para o WhatsApp.</p>
      </div>
    </section>
  );
}
