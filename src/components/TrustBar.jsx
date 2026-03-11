import { motion } from 'framer-motion'
import { FaMicroscope, FaHeart, FaUserMd, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'

const badges = [
  { icon: FaUserMd, text: 'Dr. Muñoz — Veterinario Certificado' },
  { icon: FaMicroscope, text: 'Diagnóstico por Imagen (Rayos X)' },
  { icon: FaHeart, text: 'Atención Personalizada' },
  { icon: FaMapMarkerAlt, text: 'Brisas del Golf, San Miguelito' },
  { icon: FaPhone, text: 'Llama: 390-2914' },
]

export default function TrustBar() {
  return (
    <section className="bg-[#065F46] border-y border-[#047857]/50 py-4 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-10"
        >
          {badges.map((b, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-white/90">
              <b.icon className="text-[#34D399] text-base flex-shrink-0" />
              <span className="font-medium whitespace-nowrap">{b.text}</span>
              {i < badges.length - 1 && (
                <span className="hidden md:block text-white/20 ml-4">·</span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
