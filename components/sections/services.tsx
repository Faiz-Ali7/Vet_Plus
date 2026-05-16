'use client'

import { motion } from 'framer-motion'
import { PawPrint, Stethoscope, Syringe, AlertCircle, Microscope, Pill, Bandage, Heart } from 'lucide-react'

const services = [
  {
    title: 'Cat & Dog Treatment',
    description: 'Comprehensive medical care and treatment for cats and dogs of all ages.',
    icon: PawPrint,
  },
  {
    title: 'Surgery & Neutering',
    description: 'Professional surgical services including spaying, neutering, and emergency surgery.',
    icon: Stethoscope,
  },
  {
    title: 'Vaccination',
    description: 'Complete vaccination programs to protect your pets from common diseases.',
    icon: Syringe,
  },
  {
    title: 'Emergency Care',
    description: '24/7 emergency services for acute injuries, illnesses, and critical situations.',
    icon: AlertCircle,
  },
  {
    title: 'Pet Diagnostics',
    description: 'Advanced diagnostic tools including ultrasound, X-ray, and blood tests.',
    icon: Microscope,
  },
  {
    title: 'Infection Treatment',
    description: 'Specialized treatment for bacterial, viral, and fungal infections.',
    icon: Pill,
  },
  {
    title: 'Post Surgery Care',
    description: 'Comprehensive aftercare and follow-up treatment for surgical patients.',
    icon: Bandage,
  },
  {
    title: 'Preventive Care',
    description: 'Regular checkups and preventive services to keep your pets healthy.',
    icon: Heart,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function Services() {
  return (
    <section id="services" className="section-modern relative bg-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      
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
            Comprehensive Veterinary Services
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From routine checkups to emergency surgeries, we provide expert care with compassion. Every service is designed with your pet&apos;s wellbeing at heart.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative p-8 rounded-2xl backdrop-blur-lg border border-white/30 bg-white/40 overflow-hidden shadow-soft hover:shadow-soft-lg transition-all duration-300"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="mb-4 block group-hover:scale-125 transition-transform duration-300">
                  <service.icon size={48} className="text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="h-0.5 w-8 bg-gradient-primary group-hover:w-full transition-all duration-500 rounded-full" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
