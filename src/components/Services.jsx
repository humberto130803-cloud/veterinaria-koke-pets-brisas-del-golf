import { motion } from 'framer-motion'
import {
  FaStethoscope, FaXRay, FaSyringe, FaCut, FaPaw, FaShoppingBag,
} from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaStethoscope, FaXRay, FaSyringe, FaCut, FaPaw, FaShoppingBag,
}

const colors = [
  { bg: 'bg-[#065F46]', iconBg: 'bg-[#059669]/20', icon: 'text-[#34D399]' },
  { bg: 'bg-[#065F46]', iconBg: 'bg-[#D97706]/20', icon: 'text-[#FCD34D]' },
  { bg: 'bg-[#065F46]', iconBg: 'bg-[#059669]/20', icon: 'text-[#6EE7B7]' },
  { bg: 'bg-[#065F46]', iconBg: 'bg-[#D97706]/20', icon: 'text-[#FCD34D]' },
  { bg: 'bg-[#065F46]', iconBg: 'bg-[#059669]/20', icon: 'text-[#34D399]' },
  { bg: 'bg-[#065F46]', iconBg: 'bg-[#D97706]/20', icon: 'text-[#FBBF24]' },
]

export default function Services() {
  return (
    <section id="servicios" className="bg-[#022C22] py-20 md:py-28">
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block text-[#34D399] text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Nuestros servicios
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl font-extrabold text-white mb-4"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Todo lo que tu mascota necesita,{' '}
          <span className="text-[#D97706]">en un solo lugar</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/60 max-w-xl mx-auto text-lg"
        >
          Desde consultas de rutina hasta diagnósticos avanzados. Atención veterinaria
          completa en Brisas del Golf.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((svc, i) => {
            const Icon = iconMap[svc.icon]
            const c = colors[i % colors.length]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`${c.bg} border border-[#059669]/20 rounded-2xl p-6 hover:border-[#059669]/50 hover:-translate-y-1 transition-all duration-300 group`}
              >
                <div className={`w-12 h-12 ${c.iconBg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {Icon && <Icon className={`${c.icon} text-xl`} />}
                </div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {svc.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{svc.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA below grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D97706] hover:bg-[#B45309] text-white font-bold px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
          >
            Consultar disponibilidad →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
