import { DEFAULT_WHATSAPP_MESSAGE, whatsappUrl } from '@/content/company';

// Link de WhatsApp do CTA final. O clique dispara click_contact (data-contact-channel).
export default function WhatsAppLink({
  location = 'cta_home',
  message = DEFAULT_WHATSAPP_MESSAGE,
}: {
  location?: string;
  message?: string;
}) {
  return (
    <a
      className="btn btn-ghost"
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener"
      data-contact-channel="whatsapp"
      data-contact-location={location}
    >
      Chamar no WhatsApp{' '}
      <span className="arr" aria-hidden="true">
        →
      </span>
    </a>
  );
}
