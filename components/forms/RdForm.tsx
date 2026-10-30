'use client';

import { useEffect, useRef, useState } from 'react';
import { loadRdForms, onRdConversion } from '@/lib/rd-forms';
import { trackLead } from '@/lib/tracking';
import { fillHiddenFields } from '@/lib/utm';

export const RD_FORM_ID = 'formulario-padrao-todas-as-paginas-52b3e23cc271ebbecab5';

export function RdForm({ formId, formName }: { formId: string; formName: string }) {
  const slot = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = slot.current;
    if (!element) return;

    const stopListening = onRdConversion(() => trackLead(formId, formName));
    const fields = new MutationObserver(() => {
      const form = element.querySelector('form');
      if (form) fillHiddenFields(form);
    });
    fields.observe(element, { childList: true, subtree: true });

    const viewport = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        viewport.disconnect();
        loadRdForms()
          .then(() => {
            if (window.RDStationForms) new window.RDStationForms(RD_FORM_ID, 'null').createForm();
          })
          .catch(() => setFailed(true));
      },
      { rootMargin: '300px' },
    );
    viewport.observe(element);

    return () => {
      stopListening();
      fields.disconnect();
      viewport.disconnect();
    };
  }, [formId, formName]);

  return (
    <div ref={slot} className="rd-form-slot">
      <div id={RD_FORM_ID} />
      {failed && (
        <p role="alert" className="text-ink-soft">
          Não foi possível carregar o formulário. Fale com a gente pelo WhatsApp ou telefone.
        </p>
      )}
    </div>
  );
}
