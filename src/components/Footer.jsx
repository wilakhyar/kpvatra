import { FaWhatsapp, FaInstagram, FaYoutube, FaFacebookF } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="w-full bg-[#0A0907] py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* Main row */}
        <div data-aos="fade-up" className="flex flex-col sm:flex-row sm:items-start justify-between gap-10 sm:gap-8">

          {/* Kiri - Logo + Tombol */}
          <div className="flex flex-col gap-4 items-start">
            <img src="/assets/Logo5.png" alt="Vastra Logo" className="h-14 md:h-16 object-contain" />
            <button
              onClick={() => document.getElementById("kontak").scrollIntoView({ behavior: "smooth" })}
              className="border border-white text-white text-xs px-5 py-2.5 rounded hover:bg-white hover:text-[#0A0907] transition-all duration-200">
              Hubungi Kami →
            </button>
          </div>

          {/* Tengah - Layanan */}
          <div className="flex flex-col gap-3">
            <p className="text-white text-sm font-semibold">
              Layanan <span className="text-[#C5AC8E]">:</span>
            </p>
            <a href="#layanan" className="text-white/60 text-xs hover:text-[#C5AC8E] transition-colors">Architectural Design</a>
            <a href="#layanan" className="text-white/60 text-xs hover:text-[#C5AC8E] transition-colors">Engineering Draft</a>
            <a href="#layanan" className="text-white/60 text-xs hover:text-[#C5AC8E] transition-colors">Architectural Visualisation</a>
          </div>

          {/* Kanan - Sosmed */}
          <div className="flex sm:flex-col flex-row gap-3">
            {[
              { icon: <FaWhatsapp />, href: "https://wa.me/6289684439993", label: "WhatsApp" },
              { icon: <FaInstagram />, href: "#", label: "Instagram" },
              { icon: <FaYoutube />, href: "#", label: "YouTube" },
              { icon: <FaFacebookF />, href: "#", label: "Facebook" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}
                 className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-white text-sm hover:border-[#C5AC8E] hover:text-[#C5AC8E] transition-all duration-200">
                {s.icon}
              </a>
            ))}
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 pt-5 border-t border-white/10 text-center">
          <p className="text-white/25 text-xs tracking-wide">
            © 2025 CV Vastra. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer