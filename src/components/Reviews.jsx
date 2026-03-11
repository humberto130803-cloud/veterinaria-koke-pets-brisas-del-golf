import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          className={i < count ? 'text-[#FCD34D]' : 'text-white/20'}
          size={14}
        />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="bg-[#011F17] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#34D399] text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Testimonios
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Lo que dicen nuestros{' '}
            <span className="text-[#34D399]">clientes</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-3"
          >
            <FaGoogle className="text-[#4285F4] text-2xl" />
            <span className="text-white/70 text-lg">
              <span className="text-white font-bold text-2xl">{siteConfig.rating}</span>
              /5 en Google Maps
            </span>
            <div className="flex gap-0.5 ml-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < Math.round(siteConfig.rating) ? 'text-[#FCD34D]' : 'text-white/20'} size={18} />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#065F46]/50 border border-[#059669]/20 rounded-2xl p-6 flex flex-col"
            >
              <Stars count={r.stars} />
              <blockquote className="text-white text-lg font-semibold mt-4 mb-3 leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>
                "{r.text}"
              </blockquote>
              <p className="text-white/60 text-sm leading-relaxed flex-1">{r.detail}</p>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/10">
                <div className="w-9 h-9 rounded-full bg-[#D97706] flex items-center justify-center text-white font-bold text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{r.name}</div>
                  <div className="text-white/40 text-xs flex items-center gap-1">
                    <FaGoogle className="text-[#4285F4]" size={10} />
                    Google
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leave review CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-white/50 text-sm">
            ¿Visitaste nuestra clínica?{' '}
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#34D399] hover:text-[#6EE7B7] underline transition-colors"
            >
              Déjanos tu reseña en Facebook
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
