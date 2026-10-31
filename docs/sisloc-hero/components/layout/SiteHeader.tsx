"use client";

// Header do site. Versão inicial: o Claude Code deve evoluir para mega-menu
// em "Sistema de Gestão" e "Soluções" (Fase 0 do prompt mestre).
// Todos os links internos terminam com "/" (trailing slash obrigatório).

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/solucoes/sisloc-sistema-de-gestao/", label: "Sistema de Gestão" },
  { href: "/solucoes/", label: "Soluções" },
  { href: "https://lp.sisloc.com.br/sisloc-isa-assistente-de-vendas", label: "ISA", badge: "IA", external: true },
  { href: "/sobre-nos/", label: "Sobre Nós" },
  { href: "/blog/", label: "Blog" },
];

const CLIENT_AREA = "https://atendimento.sisloc.com.br/hc/pt-br";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sl-header">
      <div className="sl-wrap">
        <Link href="/" className="sl-logo" aria-label="Sisloc — página inicial">
          {/* Logo oficial: salve o SVG em public/brand/sisloc-logo.svg */}
          <Image src="/brand/sisloc-logo.svg" alt="Sisloc" width={120} height={32} priority />
        </Link>

        <nav className="sl-nav" aria-label="Principal">
          {NAV.map((item) =>
            item.external ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener">
                {item.label}
                {item.badge && <span className="sl-badge-ia">{item.badge}</span>}
              </a>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="sl-header__right">
          <a className="sl-header__client" href={CLIENT_AREA} target="_blank" rel="noopener">
            Área do Cliente
          </a>
          <Link className="sl-btn sl-btn--dark" href="/solucoes/sisloc-sistema-de-gestao/">
            Fale com um especialista
          </Link>
          <button
            className="sl-burger"
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="sl-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"}
                stroke="#1a1d26"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="sl-mobile-menu" className="sl-mobile-menu" aria-label="Menu móvel">
          {NAV.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)} {...(item.external ? { target: "_blank", rel: "noopener" } : {})}>
              {item.label}
              {item.badge && <span className="sl-badge-ia">{item.badge}</span>}
            </a>
          ))}
          <a href={CLIENT_AREA} target="_blank" rel="noopener">Área do Cliente</a>
          <Link className="sl-btn sl-btn--primary" href="/solucoes/sisloc-sistema-de-gestao/" onClick={() => setOpen(false)}>
            Fale com um especialista
          </Link>
        </nav>
      )}
    </header>
  );
}
