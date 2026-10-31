"use client";
import { trackClickContact } from "@/lib/tracking";
import { WHATSAPP } from "@/components/layout/nav";

export default function WhatsAppLink() {
  return (
    <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noopener" onClick={() => trackClickContact("whatsapp", "cta_home")}>
      Chamar no WhatsApp <span className="arr" aria-hidden="true">→</span>
    </a>
  );
}
