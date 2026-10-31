import Script from 'next/script';
import { consentModeEnabled, siteEnv } from '@/lib/env';

export const GTM_ID = 'GTM-W94NT27';

const consentDefaults = consentModeEnabled
  ? `function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});`
  : '';

// O chat AZpost carrega pelo GTM; a posição é definida aqui, longe do WhatsApp à esquerda.
const bootstrap = `window.chatwootSettings={position:'right'};window.dataLayer=window.dataLayer||[];${consentDefaults}dataLayer.push({site_env:'${siteEnv}'});`;

const loader = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;

export function GtmBootstrap() {
  return <script dangerouslySetInnerHTML={{ __html: bootstrap }} />;
}

export function GtmLoader() {
  return (
    <Script id="gtm" strategy="afterInteractive">
      {loader}
    </Script>
  );
}

export function GtmNoScript() {
  return (
    <noscript>
      <iframe
        title="Google Tag Manager"
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  );
}
