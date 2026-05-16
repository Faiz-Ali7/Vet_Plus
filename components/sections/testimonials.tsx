'use client'

import { motion } from 'framer-motion'
import { User, Users, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Khan',
    role: 'Dog Owner',
    content:
      'When my dog broke his leg, Vet Plus was there to help. The surgery was successful and the aftercare was exceptional. My dog is now running around like nothing happened!',
    rating: 5,
    avatarIcon: User,
  },
  {
    name: 'Ahmed Ali',
    role: 'Cat Owner',
    content:
      'I was worried about my cat\'s spaying procedure, but the team at Vet Plus was so professional and caring. They explained everything and made sure I was comfortable with the process.',
    rating: 5,
    avatarIcon: User,
  },
  {
    name: 'Fatima Hassan',
    role: 'Pet Parent',
    content:
      'My cat had a serious pyometra condition. The emergency team at Vet Plus saved her life with quick surgery and excellent post-operative care. Highly recommended!',
    rating: 5,
    avatarIcon: User,
  },
  {
    name: 'Hassan Mahmood',
    role: 'Dog Owner',
    content:
      'The 24/7 emergency service was lifesaving when my dog got injured. The team responded immediately and provided excellent treatment. I\'m forever grateful.',
    rating: 5,
    avatarIcon: Users,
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

export function Testimonials() {
  return (
    <section id="testimonials" className="section-modern relative bg-gradient-to-b from-primary/3 via-white to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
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
            Loved by Pet Owners
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Hear from pet parents who trust Vet Plus Clinic with their beloved companions and their most precious moments.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={cardVariants}
              className="group relative p-8 rounded-2xl backdrop-blur-lg border border-white/30 bg-white/40 hover:bg-white/60 shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-primary text-primary group-hover:text-accent transition-colors" />
                  ))}
                </div>
                
                <p className="text-foreground text-base leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/20">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <testimonial.avatarIcon size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
