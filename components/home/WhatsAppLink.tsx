import { DEFAULT_WHATSAPP_MESSAGE, whatsappUrl } from '@/content/company';

export default function WhatsAppLink() {
  return (
    <a
      className="btn btn-ghost"
      href={whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener"
      data-contact-channel="whatsapp"
      data-contact-location="cta_home"
    >
      Chamar no WhatsApp{' '}
      <span className="arr" aria-hidden="true">
        →
      </span>
    </a>
  );
}
