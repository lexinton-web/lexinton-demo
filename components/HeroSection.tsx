'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { HomeSearchBar } from '@/components/search/HomeSearchBar'

const ease = [0.22, 1, 0.36, 1] as const

/*
 * Portada "lateral" (aprobada dic-2026, ver docs/DECISIONES.md §11): foto a color (pedido del
 * cliente) con azul noche a la izquierda detrás del texto, que se abre hacia la foto a la
 * derecha, igual que los encabezados interiores (lib/hero.ts). Texto blanco.
 * Hasta lg el texto ocupa casi todo el ancho, así que el velo es parejo.
 */

export default function HeroSection() {
  return (
    <section className="relative h-[100svh] min-h-[680px] flex flex-col overflow-x-clip bg-[#0f1923]">

      {/* IMAGEN ESTÁTICA — LCP target, priority. Full color (pedido del cliente) */}
      <div className="absolute inset-0">
        <Image
          src="/palermo1.jpg"
          alt="Palermo, Buenos Aires"
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Velo de lectura: azul noche detrás del texto, foto a color a la derecha */}
      <div className="absolute inset-0 pointer-events-none bg-[#0f1923]/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#0f1923]/95 lg:from-30% lg:via-[#0f1923]/75 lg:via-50% lg:to-[#0f1923]/0" />
      {/* Velo superior para que el menú transparente se lea sobre la foto */}
      <div className="absolute top-0 left-0 right-0 h-48 pointer-events-none bg-gradient-to-b from-[#0f1923]/80 via-[#0f1923]/35 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center text-white text-left pt-[68px]">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-10 flex flex-col items-start">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="text-[10.5px] font-semibold tracking-[0.28em] uppercase text-white/85">
              Palermo · Buenos Aires
            </span>
            <span className="block w-8 h-px bg-white/60" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.5 }}
            className="font-serif text-[clamp(2.8rem,6.5vw,5.2rem)] font-normal leading-[1.08] tracking-[-0.01em] max-w-4xl text-balance mb-6"
          >
            Vendé bien.{' '}
            <em className="italic">Comprá mejor.</em>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}
            className="text-[16px] sm:text-[18px] text-white/90 leading-[1.7] max-w-xl mb-10 text-balance"
          >
            Coordinamos venta, compra y tasación con una estrategia clara,
            tiempos sincronizados y acompañamiento experto.
          </motion.p>

          {/* Search widget — alineado a la izquierda con el texto */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.9 }}
            className="w-full [&>div]:mx-0"
          >
            <HomeSearchBar />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[9px] tracking-[0.24em] uppercase text-white/60 font-medium">Scroll</span>
          <div className="w-px h-8 bg-white/30 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-white/70"
              style={{ height: '40%' }}
              animate={{ y: ['0%', '150%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
