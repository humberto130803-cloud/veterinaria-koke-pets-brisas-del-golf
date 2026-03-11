import { FaWhatsapp, FaFacebook, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Preguntas', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="bg-[#011F17] border-t border-[#059669]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#D97706] flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>KP</span>
              </div>
              <div>
                <div className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
                  Koke Pets
                </div>
                <div className="text-[#6EE7B7] text-xs tracking-widest uppercase -mt-0.5">
                  Clínica Veterinaria
                </div>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-5 max-w-xs">
              Atención veterinaria profesional con amor genuino por los animales.
              Brisas del Golf, San Miguelito, Panamá.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/40 flex items-center justify-center text-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#4267B2]/20 hover:bg-[#4267B2]/40 flex items-center justify-center text-[#4267B2] transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
              Navegación
            </h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/50 hover:text-[#34D399] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }}>
              Contacto
            </h4>
            <div className="space-y-3">
              <a
                href="tel:3902914"
                className="flex items-center gap-2 text-white/50 hover:text-[#34D399] text-sm transition-colors"
              >
                <FaPhone className="text-[#D97706] flex-shrink-0" size={12} />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/50 hover:text-[#34D399] text-sm transition-colors"
              >
                <FaWhatsapp className="text-[#25D366] flex-shrink-0" size={13} />
                WhatsApp
              </a>
              <div className="flex items-start gap-2 text-white/50 text-sm">
                <FaMapMarkerAlt className="text-[#D97706] flex-shrink-0 mt-0.5" size={12} />
                <span>{siteConfig.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>© {new Date().getFullYear()} Clínica Veterinaria Koke Pets. Todos los derechos reservados.</span>
          <span className="flex items-center gap-1">
            Desarrollado con <FaHeart className="text-[#D97706] mx-1" size={10} /> por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#34D399] hover:text-white transition-colors ml-1"
            >
              Axiom Software & AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
