"use client";

// Formulário "Quero conhecer a ISA". O id="form-isa-01" é exigido pelos acionadores atuais do GTM.
// INTEGRAÇÃO PENDENTE: enviar ao RD Station (ver prompt mestre, seção 11). Evento form_submission só após sucesso.
import { FormEvent, useEffect, useState } from "react";
import { trackFormSubmission } from "@/lib/tracking";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
type Key = "nome" | "email" | "emp" | "tel";

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
}

export default function IsaLeadForm() {
  const [tel, setTel] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [sent, setSent] = useState(false);
  const [utms, setUtms] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const stored = JSON.parse(sessionStorage.getItem("sisloc_utms") || "{}");
      const fresh: Record<string, string> = {};
      UTM_KEYS.forEach((k) => { const v = q.get(k); if (v) fresh[k] = v; });
      const merged = { ...fresh, ...stored };
      sessionStorage.setItem("sisloc_utms", JSON.stringify(merged));
      setUtms(merged);
    } catch { /* sem sessionStorage: segue sem UTMs */ }
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const errs: Partial<Record<Key, string>> = {};
    if (v("nome").length < 2) errs.nome = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errs.email = "Informe um e-mail válido, como nome@empresa.com.br.";
    if (v("empresa").length < 2) errs.emp = "Informe o nome da sua locadora.";
    if (v("telefone").replace(/\D/g, "").length < 10) errs.tel = "Informe o telefone com DDD.";
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { (document.getElementById(`fi-${first}`) as HTMLInputElement | null)?.focus(); return; }
    // TODO: enviar ao RD Station aqui e só então disparar o evento.
    trackFormSubmission("form-isa-01", utms);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="form rv">
        <div className="ok-msg" role="status">
          <span className="check"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#15803d" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <h3>Pedido recebido!</h3>
          <p className="legal">O time comercial da Sisloc vai entrar em contato para agendar a demonstração da ISA.</p>
        </div>
      </div>
    );
  }

  const field = (id: Key, name: string, label: string, props: Record<string, unknown> = {}) => (
    <div className="field">
      <label htmlFor={`fi-${id}`}>{label}</label>
      <input id={`fi-${id}`} name={name} required aria-invalid={errors[id] ? true : undefined} aria-describedby={`ei-${id}`} {...props} />
      <span className="err" id={`ei-${id}`}>{errors[id]}</span>
    </div>
  );

  return (
    <form className="form rv" id="form-isa-01" noValidate onSubmit={onSubmit} style={{ "--d": ".12s" } as React.CSSProperties}>
      <h3>Quero conhecer a ISA</h3>
      <div className="fgrid">
        {field("nome", "nome", "Nome", { autoComplete: "name" })}
        {field("email", "email", "E-mail", { type: "email", autoComplete: "email" })}
        {field("emp", "empresa", "Empresa", { autoComplete: "organization" })}
        {field("tel", "telefone", "Telefone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(31) 99999-9999", value: tel, onChange: (e: React.ChangeEvent<HTMLInputElement>) => setTel(maskPhone(e.target.value)) })}
      </div>
      {Object.entries(utms).map(([k, val]) => <input key={k} type="hidden" name={k} value={val} />)}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      <button className="btn btn-primary" type="submit">Quero conhecer a ISA</button>
      <span className="safe"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#15803d" strokeWidth="2.4"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>Seus dados estão protegidos conosco.</span>
    </form>
  );
}
