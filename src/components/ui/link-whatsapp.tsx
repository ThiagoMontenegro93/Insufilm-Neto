"use client";

import { forwardRef } from "react";
import { usePlataforma } from "@/lib/store";
import { linkWhatsapp } from "@/lib/contato";

type Props = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Mensagem que já vai escrita no WhatsApp. */
  texto?: string;
};

/**
 * Link direto para o WhatsApp comercial do Creator Hub (padrão: (21) 99017-9141).
 * Usado em todo botão de orçamento/contato, inclusive dentro de componentes de servidor.
 */
export const LinkWhatsapp = forwardRef<HTMLAnchorElement, Props>(({ texto = "Olá, Aplik Films! Quero um orçamento.", children, ...props }, ref) => {
  const { site } = usePlataforma().config;
  return (
    <a ref={ref} href={linkWhatsapp(site, texto)} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
});
LinkWhatsapp.displayName = "LinkWhatsapp";
