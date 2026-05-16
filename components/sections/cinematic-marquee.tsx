'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const marqueeImages = [
  { id: 1, src: '/images/marquee-1.jpg', alt: 'Woman jogging with golden retriever' },
  { id: 2, src: '/images/marquee-2.jpg', alt: 'Man running with black Labrador' },
  { id: 3, src: '/images/marquee-3.jpg', alt: 'Couple jogging with brown dog' },
  { id: 4, src: '/images/marquee-4.jpg', alt: 'Woman jogging with German Shepherd' },
  { id: 5, src: '/images/marquee-5.jpg', alt: 'Man jogging with Beagle' },
]

export function CinematicMarquee() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden bg-gradient-to-b from-background to-muted/20">
      {/* Section title and description */}
      <div className="px-4 md:px-8 mb-12 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-foreground">
          Healthy Pets, Happy Lives
        </h2>
        <p className="text-muted-foreground text-lg">
          Watch dogs and their owners thrive together with proper veterinary care
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden">
        {/* Left fade gradient */}
        <div className="absolute left-0 top-0 w-20 md:w-40 h-full bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />

        {/* Right fade gradient */}
        <div className="absolute right-0 top-0 w-20 md:w-40 h-full bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

        {/* Marquee track */}
        <motion.div
          ref={containerRef}
          className="flex gap-6 md:gap-8 py-8"
          animate={{ x: [-2000, 0] }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
            repeatType: 'loop',
          }}
        >
          {/* Render twice for seamless looping */}
          {[...marqueeImages, ...marqueeImages].map((image, idx) => (
            <motion.div
              key={`${image.id}-${idx}`}
              className="flex-shrink-0 relative group"
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 10 }}
            >
              {/* Image card */}
              <div className="relative w-80 md:w-[500px] h-72 md:h-96 rounded-2xl overflow-hidden shadow-soft-xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 320px, 500px"
                  priority={idx < marqueeImages.length}
                />

                {/* Cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20 pointer-events-none" />

                {/* Subtle shadow beneath */}
                <div className="absolute -bottom-2 left-0 right-0 h-16 bg-gradient-to-b from-black/10 to-transparent blur-2xl pointer-events-none" />
              </div>

              {/* Depth indicator */}
              <div className="absolute -inset-4 rounded-2xl border border-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade line for polish */}
      <div className="mt-12 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />

      {/* Trust message */}
      <div className="mt-8 text-center text-muted-foreground">
        <p className="text-sm md:text-base">
          Professional veterinary care for every stage of your pet&apos;s journey
        </p>
      </div>
    </section>
  )
}
