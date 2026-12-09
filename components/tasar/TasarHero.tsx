'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { EASE } from '@/lib/motion'
import { hero } from '@/lib/hero'

export default function TasarHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={sectionRef} className={`${hero.section} pt-[calc(68px+4rem)] pb-20 sm:pt-[calc(68px+6rem)] sm:pb-28 relative overflow-hidden`}>
      {/* Parallax background image */}
      <motion.div style={{ y }} className="absolute inset-0 scale-110 pointer-events-none">
        <Image
          src="/palermo1.jpg"
          fill
          alt=""
          className={hero.image}
          sizes="100vw"
          priority
        />
      </motion.div>

      {/* Velo para que el texto se lea sobre la foto */}
      <div className={`absolute inset-0 ${hero.overlay}`} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className={`text-[10.5px] font-bold tracking-[0.22em] uppercase ${hero.eyebrow} mb-5`}
        >
          Lexinton Propiedades · Tasaciones
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          className={`font-serif text-[clamp(2.2rem,5vw,4rem)] font-normal ${hero.title} leading-[1.1] tracking-[-0.01em] mb-6 max-w-2xl`}
        >
          La venta de tu propiedad
          <br />
          <em className={`italic ${hero.emphasis}`}>comienza acá.</em>
        </motion.h1>
      </div>
    </section>
  )
}
