/**
 * WhatsApp de contacto general (botón flotante, barra de celular, footer).
 * Las cards de propiedades arman su propio mensaje con los datos de la propiedad.
 */

export const WHATSAPP_PHONE = '5491131519928' // formato internacional sin + ni espacios

const DEFAULT_MESSAGE = 'Hola, me comunico desde la web de Lexinton Propiedades.'

/**
 * Mensajes propios por página. /tasar es la página de la campaña de ChatGPT Ads:
 * el mensaje distinto permite saber que el contacto vino de ahí.
 */
const PAGE_MESSAGES: { prefix: string; message: string }[] = [
  { prefix: '/tasar', message: 'Hola, me interesa tasar mi propiedad' },
]

export function whatsappMessageFor(pathname?: string | null): string {
  if (pathname) {
    const match = PAGE_MESSAGES.find(
      (p) => pathname === p.prefix || pathname.startsWith(`${p.prefix}/`)
    )
    if (match) return match.message
  }
  return DEFAULT_MESSAGE
}

export function whatsappUrl(pathname?: string | null): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessageFor(pathname))}`
}
