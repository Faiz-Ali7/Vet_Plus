'use client'

import { motion } from 'framer-motion'
import { Users, Heart, Microscope, Clock, Star, Building2 } from 'lucide-react'

const reasons = [
  {
    title: 'Experienced Surgeons',
    description: 'Our team consists of qualified veterinary surgeons with years of specialized training and experience.',
    icon: Users,
  },
  {
    title: 'Compassionate Care',
    description: 'We treat every pet as if they were our own, with gentleness, patience, and genuine care.',
    icon: Heart,
  },
  {
    title: 'Modern Equipment',
    description: 'We invest in the latest medical technology to provide accurate diagnostics and effective treatment.',
    icon: Microscope,
  },
  {
    title: '24/7 Availability',
    description: 'Our emergency services are available round the clock for urgent pet medical needs.',
    icon: Clock,
  },
  {
    title: 'Trusted by Hundreds',
    description: 'With over 5000 pets treated and 300+ reviews, we\'re the trusted choice in Islamabad.',
    icon: Star,
  },
  {
    title: 'Professional Environment',
    description: 'Our clean, modern clinic provides a calm and welcoming space for pets and their families.',
    icon: Building2,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function WhyUs() {
  return (
    <section id="why-us" className="section-modern relative bg-gradient-to-b from-white via-accent/3 to-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div className="inline-block mb-4">
            <span className="accent-line mx-auto block" />
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Why Choose Vet Plus
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We combine expertise, modern technology, and genuine care for your pets with a commitment to excellence.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl backdrop-blur-lg border border-white/30 bg-white/40 hover:bg-white/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="mb-4 block group-hover:scale-110 transition-transform duration-300">
                  <reason.icon size={48} className="text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
