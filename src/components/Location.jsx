import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaClock, FaFacebook } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="bg-[#022C22] py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#34D399] text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Encuéntranos
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-white"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Horario y{' '}
            <span className="text-[#D97706]">ubicación</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-[#059669]/20 shadow-xl shadow-black/40"
          >
            <iframe
              src={siteConfig.mapEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Koke Pets"
              className="block"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Contact info */}
            <div className="bg-[#065F46]/50 border border-[#059669]/20 rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#D97706] text-xl mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-semibold">Dirección</div>
                  <div className="text-white/60 text-sm mt-0.5">{siteConfig.address}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-[#D97706] text-base flex-shrink-0" />
                <div>
                  <div className="text-white font-semibold">Teléfono</div>
                  <a href="tel:3902914" className="text-[#34D399] text-sm hover:underline mt-0.5 block">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FaFacebook className="text-[#4267B2] text-xl flex-shrink-0" />
                <div>
                  <div className="text-white font-semibold">Facebook</div>
                  <a
                    href={siteConfig.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#34D399] text-sm hover:underline mt-0.5 block"
                  >
                    facebook.com/kokepets
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-[#065F46]/50 border border-[#059669]/20 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <FaClock className="text-[#D97706] text-lg" />
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                  Horario de Atención
                </h3>
              </div>
              <div className="space-y-2">
                {siteConfig.hours.map((h, i) => (
                  <div
                    key={i}
                    className={`flex justify-between items-center py-2 border-b border-white/5 last:border-0 ${
                      h.day === 'Miércoles' ? 'text-white' : 'text-white/50'
                    }`}
                  >
                    <span className="text-sm font-medium">{h.day}</span>
                    <span className={`text-sm ${h.day === 'Miércoles' ? 'text-[#34D399] font-semibold' : ''}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-white/40 text-xs mt-3">
                * Horario confirmado para miércoles. Contacta para verificar otros días.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
