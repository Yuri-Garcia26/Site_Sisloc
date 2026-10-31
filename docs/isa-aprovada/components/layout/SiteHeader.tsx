"use client";

// Header fixo: transparente sobre o hero e com fundo de vidro fosco depois de rolar.
// Menu móvel acessível (aria-expanded, fecha com Esc).
// Próxima evolução prevista (Fase 0 do prompt mestre): mega-menu em "Sistema de Gestão" e "Soluções".

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CLIENT_AREA, NAV, ISA_URL } from "./nav";

// Páginas cujo topo é escuro: o header fica com texto claro até o usuário rolar.
const DARK_HERO = [ISA_URL];

function Logo() {
  // PROVISÓRIO: trocar pelo SVG oficial (public/brand/sisloc-logo.svg) com next/image.
  return (
    <>
      <span className="logo-mark" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <i key={i} />
        ))}
      </span>
      sisloc
    </>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";
  const onDark = DARK_HERO.some((p) => pathname.startsWith(p));
  const isActive = (href: string) => href !== "/" && pathname.startsWith(href) && href !== "/solucoes/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${onDark ? " on-dark" : ""}`}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="Sisloc, página inicial">
          <Logo />
        </Link>
        <nav className="nav" aria-label="Principal">
          {NAV.map((item) =>
            "external" in item || item.href.startsWith("/blog/") ? (
              // /blog/ é servido pelo WordPress via proxy: link comum, sem navegação client-side.
              <a key={item.label} href={item.href} {...("external" in item ? { target: "_blank", rel: "noopener" } : {})}>
                {item.label}
                {"badge" in item && <span className="badge-ia">{item.badge}</span>}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className={isActive(item.href) ? "active" : undefined} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
                {"badge" in item && <span className="badge-ia">{item.badge}</span>}
              </Link>
            ),
          )}
        </nav>
        <div className="h-right">
          <a className="h-client" href={CLIENT_AREA} target="_blank" rel="noopener">
            Área do Cliente
          </a>
          <a className="btn btn-dark" href="#contato">
            Fale com um especialista
          </a>
          <button
            className="burger"
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mmenu"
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
      <nav className="mmenu" id="mmenu" aria-label="Menu móvel" hidden={!open} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {NAV.map((item) => (
          <a key={item.label} href={item.href} {...("external" in item ? { target: "_blank", rel: "noopener" } : {})}>
            {item.label}
            {"badge" in item && <span className="badge-ia">{item.badge}</span>}
          </a>
        ))}
        <a href={CLIENT_AREA} target="_blank" rel="noopener">
          Área do Cliente
        </a>
        <a className="btn btn-primary" href="#contato">
          Fale com um especialista
        </a>
      </nav>
    </header>
  );
}
