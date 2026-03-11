import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone, FaStar } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.hero}')` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#022C22]/95 via-[#022C22]/75 to-[#022C22]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#022C22]/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#D97706]/20 border border-[#D97706]/40 text-[#FCD34D] text-sm font-medium px-4 py-1.5 rounded-full mb-6"
          >
            <FaStar className="text-xs" />
            {siteConfig.rating} Estrellas en Google · Brisas del Golf
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Tu mascota merece{' '}
            <span className="text-[#34D399] block md:inline">atención experta</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg md:text-xl leading-relaxed mb-8"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Clínica veterinaria con atención profesional, diagnóstico por imagen y
            amor genuino por los animales. El Dr. Muñoz y su equipo están aquí para
            cuidar de quien más quieres.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-lg px-8 py-4 rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg shadow-green-900/40"
            >
              <FaWhatsapp className="text-xl" />
              Agendar por WhatsApp
            </a>
            <a
              href="tel:3902914"
              className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-lg px-8 py-4 rounded-2xl transition-all duration-200 backdrop-blur-sm"
            >
              <FaPhone className="text-base" />
              390-2914
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap gap-6 mt-12"
          >
            {[
              { value: '4.2★', label: 'Calificación Google' },
              { value: '+500', label: 'Mascotas atendidas' },
              { value: '1', label: 'Veterinario certificado' },
              { value: 'BDG', label: 'Brisas del Golf' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-[#34D399] text-2xl font-extrabold" style={{ fontFamily: 'var(--font-heading)' }}>
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs font-medium mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs flex flex-col items-center gap-2"
      >
        <div className="w-0.5 h-8 bg-white/20 rounded-full" />
        <span>scroll</span>
      </motion.div>
    </section>
  )
}
