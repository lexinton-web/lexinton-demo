'use client'

import { useEffect } from 'react'
import { track } from '@/lib/track'
import { WHATSAPP_PHONE } from '@/lib/whatsapp'

/**
 * Un solo listener para todos los links al WhatsApp de Lexinton (botón flotante, barra de
 * celular, footer, cards). El botón de compartir usa wa.me sin número y no cuenta.
 */
export function WhatsAppTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return
      if (e.target.closest(`a[href*="wa.me/${WHATSAPP_PHONE}"]`)) track('whatsapp_click')
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
