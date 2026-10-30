import { BrandIcon } from '@/components/ui/BrandIcon';
import { whatsappUrl } from '@/content/company';

// A classe btn-whatsapp-float é contrato com o GTM: não renomear.
export function WhatsAppButton({ message }: { message: string }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener"
      aria-label="Chamar a Sisloc no WhatsApp"
      data-contact-channel="whatsapp"
      data-contact-location="botao-flutuante"
      className="btn-whatsapp-float fixed bottom-4 left-4 z-30 grid size-14 place-items-center rounded-full bg-[#0f7a40] text-white shadow-card-hover"
    >
      <BrandIcon name="whatsapp" className="size-7" />
    </a>
  );
}
