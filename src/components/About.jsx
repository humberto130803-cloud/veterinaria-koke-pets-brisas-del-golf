import { motion } from 'framer-motion'
import { FaPaw, FaAward, FaUsers } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const features = [
  {
    icon: FaPaw,
    title: 'Amor por los Animales',
    desc: 'Cada paciente es tratado con el mismo cuidado y dedicación que merece. No es solo trabajo — es vocación.',
  },
  {
    icon: FaAward,
    title: 'Experiencia Profesional',
    desc: 'El Dr. Muñoz y su equipo cuentan con la formación y experiencia para brindar diagnósticos precisos y tratamientos efectivos.',
  },
  {
    icon: FaUsers,
    title: 'Parte de la Comunidad',
    desc: 'Somos una clínica de barrio con valores familiares. Conocemos a nuestros pacientes y sus dueños por nombre.',
  },
]

export default function About() {
  return (
    <section id="nosotros" className="bg-[#011F17] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={siteConfig.images.about}
                alt="Golden Retriever en Koke Pets"
                className="w-full h-80 md:h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#011F17]/60 to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-[#065F46] border border-[#059669]/30 rounded-2xl p-4 shadow-xl shadow-black/40"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#D97706] rounded-full flex items-center justify-center">
                  <FaPaw className="text-white text-xl" />
                </div>
                <div>
                  <div className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                    4.2 ★
                  </div>
                  <div className="text-white/60 text-xs">Calificación Google</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-block text-[#34D399] text-sm font-semibold tracking-widest uppercase mb-4"
            >
              Quiénes somos
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Cuidado veterinario con{' '}
              <span className="text-[#34D399]">corazón y ciencia</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/70 text-lg leading-relaxed mb-8"
            >
              En Koke Pets — Brisas del Golf, combinamos tecnología médica con atención
              humanizada. Nuestro compromiso es con la salud y el bienestar de tu mascota,
              porque sabemos que para ti es parte de la familia.
            </motion.p>

            <div className="space-y-5">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-[#D97706]/20 rounded-xl flex items-center justify-center">
                    <f.icon className="text-[#D97706] text-base" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                      {f.title}
                    </div>
                    <div className="text-white/60 text-sm leading-relaxed">{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
