import { motion } from 'framer-motion'
import { FaXRay, FaHeartbeat, FaUserMd, FaHandHoldingHeart } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const reasons = [
  {
    icon: FaXRay,
    title: 'Diagnóstico por Imagen',
    desc: 'Contamos con equipos de rayos X para un diagnóstico preciso, sin necesidad de referir a otra clínica.',
    stat: '100%',
    statLabel: 'Diagnóstico en la clínica',
  },
  {
    icon: FaUserMd,
    title: 'Veterinario Especializado',
    desc: 'El Dr. Muñoz lidera el equipo con años de experiencia en medicina y cirugía veterinaria.',
    stat: 'Dr.',
    statLabel: 'Muñoz — Especialista',
  },
  {
    icon: FaHeartbeat,
    title: 'Atención Dedicada',
    desc: 'Cada mascota recibe atención individualizada. Evaluamos, explicamos y acompañamos en cada etapa del tratamiento.',
    stat: '4.2★',
    statLabel: 'Calificación Google',
  },
  {
    icon: FaHandHoldingHeart,
    title: 'Accesible para Familias',
    desc: 'Precios justos y atención cálida para las familias de Brisas del Golf y alrededores de San Miguelito.',
    stat: 'BDG',
    statLabel: 'Brisas del Golf',
  },
]

export default function WhyUs() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${siteConfig.images.dogs}')` }}
      />
      <div className="absolute inset-0 bg-[#022C22]/88" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#34D399] text-sm font-semibold tracking-widest uppercase mb-4"
          >
            ¿Por qué elegirnos?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            La diferencia que hace{' '}
            <span className="text-[#D97706]">Koke Pets</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#065F46]/60 backdrop-blur-sm border border-[#059669]/30 rounded-2xl p-6 text-center hover:bg-[#065F46]/80 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#D97706]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <r.icon className="text-[#D97706] text-2xl" />
              </div>
              <div className="text-[#34D399] text-3xl font-extrabold mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                {r.stat}
              </div>
              <div className="text-white/50 text-xs mb-3">{r.statLabel}</div>
              <h3 className="text-white font-bold text-base mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                {r.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
