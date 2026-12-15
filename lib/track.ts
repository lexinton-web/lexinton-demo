/**
 * Avisos para Google Tag Manager (dataLayer).
 *
 * Eventos que emite la web, para usar como activadores "Evento personalizado" en GTM:
 * - contact_form_submit: consulta recibida OK por el servidor (form_type, consulta, property_id)
 * - whatsapp_click:      clic en cualquier link al WhatsApp de Lexinton
 * Los dos llevan page_path. Nunca mandar datos personales (nombre, email, teléfono, mensaje).
 */

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

type TrackEvent = 'contact_form_submit' | 'whatsapp_click'

export function track(event: TrackEvent, params: Record<string, string | number | null> = {}): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params })
}
