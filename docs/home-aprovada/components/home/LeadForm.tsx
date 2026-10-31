"use client";

// Formulário de apresentação: validação acessível, máscara de telefone, UTMs em campos ocultos
// e evento form_submission. INTEGRAÇÃO PENDENTE: enviar para o RD Station (ver prompt mestre, seção 11).
import { FormEvent, useEffect, useState } from "react";
import { trackFormSubmission } from "@/lib/tracking";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
type Errors = Partial<Record<"nome" | "email" | "tel" | "emp", string>>;

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
}

export default function LeadForm() {
  const [tel, setTel] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [utms, setUtms] = useState<Record<string, string>>({});

  useEffect(() => {
    // Guarda as UTMs da primeira visita na sessão para não perder a origem do lead.
    try {
      const q = new URLSearchParams(window.location.search);
      const stored = JSON.parse(sessionStorage.getItem("sisloc_utms") || "{}");
      const fresh: Record<string, string> = {};
      UTM_KEYS.forEach((k) => { const v = q.get(k); if (v) fresh[k] = v; });
      const merged = { ...fresh, ...stored };
      sessionStorage.setItem("sisloc_utms", JSON.stringify(merged));
      setUtms(merged);
    } catch { /* sessionStorage indisponível: segue sem UTMs */ }
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const errs: Errors = {};
    if (v("nome").length < 2) errs.nome = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs.email = "Informe um e-mail válido, como nome@empresa.com.br.";
    if (v("telefone").replace(/\D/g, "").length < 10) errs.tel = "Informe o telefone com DDD.";
    if (v("empresa").length < 2) errs.emp = "Informe o nome da sua locadora.";
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { (document.getElementById(`f-${first}`) as HTMLInputElement | null)?.focus(); return; }

    // TODO: enviar ao RD Station aqui (embed ou API de conversões). Disparar o evento só após sucesso.
    trackFormSubmission("form-home-apresentacao", utms);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form rv" style={{ "--d": ".12s" } as React.CSSProperties}>
        <div className="ok-msg" role="status">
          <span className="check"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#15803d" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <h3>Recebemos seu pedido</h3>
          <p className="legal">Um especialista da Sisloc vai entrar em contato em breve.</p>
        </div>
      </div>
    );
  }

  const field = (id: "nome" | "email" | "tel" | "emp", name: string, label: string, props: Record<string, unknown> = {}) => (
    <div className="field">
      <label htmlFor={`f-${id}`}>{label}</label>
      <input id={`f-${id}`} name={name} required aria-invalid={errors[id] ? true : undefined} aria-describedby={`e-${id}`} {...props} />
      <span className="err" id={`e-${id}`}>{errors[id]}</span>
    </div>
  );

  return (
    <form className="form rv" id="form-home-apresentacao" noValidate onSubmit={onSubmit} style={{ "--d": ".12s" } as React.CSSProperties}>
      <h3>Solicite agora uma apresentação do Sisloc</h3>
      <div className="fgrid">
        {field("nome", "nome", "Nome", { autoComplete: "name" })}
        {field("email", "email", "E-mail", { type: "email", autoComplete: "email" })}
        {field("tel", "telefone", "Telefone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(31) 99999-9999", value: tel, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setTel(maskPhone(e.target.value)) })}
        {field("emp", "empresa", "Empresa", { autoComplete: "organization" })}
      </div>
      {Object.entries(utms).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <p className="legal">Ao enviar, você concorda com a <a href="/politica-de-privacidade/" style={{ textDecoration: "underline" }}>Política de Privacidade</a> da Sisloc.</p>
      <button className="btn btn-primary" type="submit">Solicitar apresentação</button>
    </form>
  );
}
