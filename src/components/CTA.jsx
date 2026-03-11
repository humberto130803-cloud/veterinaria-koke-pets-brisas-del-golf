import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${siteConfig.images.cta}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#022C22]/95 via-[#065F46]/90 to-[#022C22]/95" />

      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#D97706]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#34D399]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-[#D97706]/20 border border-[#D97706]/40 text-[#FCD34D] text-sm font-medium px-4 py-1.5 rounded-full mb-6"
        >
          🐾 Tu mascota te necesita sana y feliz
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          ¿Lista tu mascota para{' '}
          <span className="text-[#34D399]">su próxima visita?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/75 text-lg md:text-xl leading-relaxed mb-10"
        >
          Agenda tu cita en segundos por WhatsApp. Sin esperas, sin complicaciones.
          El equipo de Koke Pets está listo para atenderte.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-lg px-10 py-4 rounded-2xl transition-all duration-200 hover:scale-105 shadow-lg shadow-green-900/50"
          >
            <FaWhatsapp className="text-2xl" />
            Agendar por WhatsApp
          </a>
          <a
            href="tel:3902914"
            className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-lg px-10 py-4 rounded-2xl transition-all duration-200 backdrop-blur-sm"
          >
            <FaPhone className="text-base" />
            Llamar: 390-2914
          </a>
        </motion.div>
      </div>
    </section>
  )
}
