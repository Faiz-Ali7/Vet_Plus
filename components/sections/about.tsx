'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return

    const duration = 2000
    const increment = target / (duration / 16)
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [inView, target])

  return <span  ref={ref}>{count}</span>
}

export function About() {
  const stats = [
    { label: 'Years of Experience', value: 15 },
    { label: 'Pets Treated', value: 5000 },
    { label: 'Happy Reviews', value: 300 },
    { label: 'Success Rate', value: 98 },
  ]

  return (
    <section id="about" className="section-modern relative bg-gradient-to-b from-white via-primary/3 to-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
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
            Why Pet Owners Trust Us
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            With years of dedicated experience and a commitment to excellence, Vet Plus Clinic has become the trusted choice for pet healthcare in Islamabad.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 md:gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group text-center p-8 rounded-2xl backdrop-blur-lg border border-white/30 bg-white/40 hover:bg-white/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 relative overflow-hidden"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="text-5xl md:text-6xl font-bold bg-gradient-primary text-primary  mb-3">
                  <Counter target={stat.value} />
                  {stat.label.includes('Rate') && '%'}
                </div>
                <p className="text-muted-foreground font-semibold text-lg">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Location & Info */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-foreground">
              Located in the Heart of Islamabad
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our clinic is conveniently situated at The Interlace, I-8 Markaz, making it easily accessible
              for all pet owners in Islamabad. With ample parking and a welcoming environment, we ensure
              comfort for both pets and their families.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Address</p>
                  <p className="text-muted-foreground">The Interlace, I-8 Markaz, Islamabad</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <p className="text-muted-foreground">+92 302 3888831</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">24/7 Emergency</p>
                  <p className="text-muted-foreground">Always available for your pet</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8"
          >
            <h3 className="text-2xl font-semibold text-foreground mb-4">Our Commitment</h3>
            <ul className="space-y-3 text-muted-foreground leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Experienced veterinary surgeons with advanced training</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>State-of-the-art medical equipment and diagnostics</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Compassionate, gentle care for every patient</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Comprehensive preventive and emergency services</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Clean, professional, and welcoming environment</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
