import Script from 'next/script'

/**
 * Google Tag Manager — contenedor de Lexinton (el mismo que usaba el WordPress).
 *
 * Usa el snippet oficial de Google.
 *
 * Solo se activa en lexinton.com.ar: la copia de demo, los previews de Vercel y
 * localhost comparten este código y ensuciarían los datos.
 */

const GTM_ID = 'GTM-K8VHHKK'

const SNIPPET = `(function(w,d,s,l,i){
if(!/(^|\\.)lexinton\\.com\\.ar$/.test(w.location.hostname))return;
w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`

export function GoogleTagManager() {
  return (
    <Script id="google-tag-manager" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: SNIPPET }} />
  )
}
