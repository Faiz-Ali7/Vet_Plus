'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Sparkles, CheckCircle } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative w-full pt-32 pb-16 md:py-40 overflow-hidden">
      {/* Sophisticated background with layered gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="mb-6 inline-block"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="px-4 py-2 bg-gradient-to-r from-accent/20 to-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20 backdrop-blur-lg flex items-center gap-2 w-fit">
                <Sparkles size={14} />
                24/7 EMERGENCY CARE AVAILABLE
              </span>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-7xl font-bold mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Compassionate Veterinary Care You Can Trust
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Vet Plus Clinic provides expert veterinary services with compassion and dedication. From routine checkups to emergency surgeries, our experienced team is here for your pets 24/7.
            </motion.p>

            {/* Key Features */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white/30 backdrop-blur-lg border border-white/20">
                <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-semibold">24/7 Emergency Response</span>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white/30 backdrop-blur-lg border border-white/20">
                <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-semibold">Experienced Surgical Team</span>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-white/30 backdrop-blur-lg border border-white/20 md:col-span-2">
                <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-semibold">Advanced Medical Equipment</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.a
                href="#contact"
                className="btn-premium-primary px-8 py-4 rounded-xl text-center"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Appointment
              </motion.a>
              <motion.a
                href="tel:+923023888831"
                className="px-8 py-4 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/5 transition-all duration-300 text-center backdrop-blur-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Emergency: +92 302 3888831
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="relative h-96 md:h-full min-h-96"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl" />
            <Image
              src="/images/hero-pet.jpg"
              alt="Happy pet at veterinary clinic"
              fill
              className="object-cover rounded-2xl shadow-soft-xl"
              priority
            />
            
            {/* Floating card with stats */}
            <motion.div
              className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-subtle rounded-lg p-4 shadow-soft-xl max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">4.9★</p>
                <p className="text-sm text-muted-foreground">300+ Happy Pet Parents</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
