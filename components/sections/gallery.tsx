'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const galleryImages = [
  {
    title: 'Happy Pets',
    src: '/images/gallery-2.jpg',
    className: 'md:col-start-1 md:row-start-1',
  },
  {
    title: 'Veterinary Care',
    src: '/images/gallery-1.jpg',
    className: 'md:col-start-2 md:row-span-2 md:col-span-2 md:row-start-1',
  },
  {
    title: 'Medical Equipment',
    src: '/images/gallery-3.jpg',
    className: 'md:col-start-4 md:row-start-1',
  },
  // {
  //   title: 'Professional Team',
  //   src: '/images/gallery-4.jpg',
  //   className: 'md:col-start-1 md:row-start-2',
  // },
  // {
  //   title: 'Clinic Environment',
  //   src: '/images/gallery-5.jpg',
  //   className: 'md:col-start-3 md:row-start-2',
  // },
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

export function Gallery() {
  return (
    <section id="gallery" className="section-modern relative bg-gradient-to-b from-white to-primary/3 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-y-1/2" />
      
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
            Our Clinic Gallery
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Take a look at our modern facilities and dedicated team committed to pet care.
          </p>
        </motion.div>

        {/* Bento Grid Gallery */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.src}
              variants={itemVariants}
              className={`relative h-64 md:h-80 overflow-hidden rounded-2xl shadow-soft hover:shadow-soft-lg transition-all duration-500 group ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.title}
                fill
                className="object-cover group-hover:scale-125 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <h3 className="text-white font-bold text-lg p-6">{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
