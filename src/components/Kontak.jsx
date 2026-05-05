import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Phone, Mail, MapPin } from "lucide-react"

// Ganti nama file sesuai logo klien yang kamu miliki
const clients = [
  { logo: "/assets/klien/klien-pln.png",           name: "PLN" },
  { logo: "/assets/klien/klien-prov-jateng.png",   name: "Pemerintah Prov. Jateng" },
  { logo: "/assets/klien/klien-kab-semarang.png",  name: "Pemerintah Kab. Semarang" },
  { logo: "/assets/klien/klien-kota-semarang.png", name: "Pemerintah Kota Semarang" },
  { logo: "/assets/klien/klien-5.png",             name: "Klien 5" },
  { logo: "/assets/klien/klien-6.png",             name: "Klien 6" },
]

const VISIBLE = 4

const Kontak = () => {
  const [current, setCurrent] = useState(0)
  const [focused, setFocused] = useState(0)

  const prev = () => {
    if (current === 0) return
    const newCurrent = current - 1
    setCurrent(newCurrent)
    setFocused(newCurrent)
  }

  const next = () => {
    if (current >= clients.length - VISIBLE) return
    const newCurrent = current + 1
    setCurrent(newCurrent)
    setFocused(newCurrent)
  }

  // Auto-slide setiap 3 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => {
        const newC = c >= clients.length - VISIBLE ? 0 : c + 1
        setFocused(newC)
        return newC
      })
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const visibleClients = clients.slice(current, current + VISIBLE)

  return (
    <div
      id="kontak"
      className="w-full relative overflow-hidden"
      style={{ height: "100vh", minHeight: "600px" }}
    >
      {/* Background foto */}
      <img
        src="/assets/Kontak2.png" alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center top" }}
      />

      {/* Konten — flex column untuk vertical centering */}
      <div className="relative z-10 h-full flex flex-col justify-start pt-16 md:pt-20">
        <div className="max-w-3xl mx-auto w-full px-6 sm:px-8">

        {/* ── CARD KLIEN KAMI ── */}
        <div data-aos="fade-up" className="w-full bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl px-6 sm:px-8 py-7 mb-8 md:mb-10">

          {/* Judul rata kiri */}
          <h2
            style={{ fontFamily: "'Tinos', serif" }}
            className="text-2xl md:text-3xl font-bold text-[#39515B] text-center mb-6"
          >
            KLIEN KAMI
          </h2>

          {/* Slider */}
          <div className="flex items-center gap-3">

            {/* Prev — fill sand on hover */}
            <button
              onClick={prev}
              disabled={current === 0}
              className="w-9 h-9 flex-shrink-0 rounded-full border border-[#C5AC8E] flex items-center justify-center transition-all duration-200 disabled:opacity-25"
              style={{ color: "#C5AC8E", backgroundColor: "transparent" }}
              onMouseEnter={(e) => {
                if (!e.currentTarget.disabled) {
                  e.currentTarget.style.backgroundColor = "#C5AC8E"
                  e.currentTarget.style.color = "white"
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent"
                e.currentTarget.style.color = "#C5AC8E"
              }}
            >
              <ChevronLeft size={16} />
            </button>

            {/* Cards expand effect */}
            <div className="flex gap-2 flex-1 overflow-hidden">
              {visibleClients.map((client, i) => {
                const globalIdx = current + i
                const isActive  = globalIdx === focused

                return (
                  <div
                    key={globalIdx}
                    onClick={() => setFocused(globalIdx)}
                    className="overflow-hidden rounded-xl cursor-pointer border border-gray-100 bg-white flex items-center gap-2 px-2 py-2"
                    style={{
                      flex:       isActive ? "2.5" : "0.6",
                      transition: "flex 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      minWidth:   0,
                      height:     "52px",
                      boxShadow:  isActive ? "0 2px 12px rgba(57,81,91,0.12)" : "none",
                    }}
                  >
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg bg-gray-50">
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="w-6 h-6 object-contain"
                        onError={(e) => { e.target.style.display = "none" }}
                      />
                    </div>
                    <span
                      className="text-[10px] md:text-xs text-[#39515B] font-medium leading-tight"
                      style={{
                        opacity:         isActive ? 1 : 0,
                        whiteSpace:      "nowrap",
                        overflow:        "hidden",
                        transition:      "opacity 0.3s ease",
                        transitionDelay: isActive ? "0.15s" : "0s",
                      }}
                    >
                      {client.name}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Next — fill sand on hover */}
            <button
              onClick={next}
              disabled={current >= clients.length - VISIBLE}
              className="w-9 h-9 flex-shrink-0 rounded-full border border-[#C5AC8E] flex items-center justify-center transition-all duration-200 disabled:opacity-25"
              style={{ color: "#C5AC8E", backgroundColor: "transparent" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#C5AC8E"
                e.currentTarget.style.color = "white"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent"
                e.currentTarget.style.color = "#C5AC8E"
              }}
            >
              <ChevronRight size={16} />
            </button>

          </div>
        </div>

        {/* ── HUBUNGI KAMI — rata kiri, sejajar card ── */}
        <div data-aos="fade-up" data-aos-delay="150" className="w-full">
          <h2
            style={{ fontFamily: "'Tinos', serif" }}
            className="text-2xl md:text-3xl font-bold text-white mb-5"
          >
            HUBUNGI KAMI
          </h2>

          <div className="flex flex-col gap-3 md:gap-4 mb-7">
            <a href="tel:+6289684439993" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0 group-hover:border-[#C5AC8E] transition-colors">
                <Phone size={14} className="text-[#C5AC8E]" />
              </div>
              <span className="text-white/85 text-sm group-hover:text-[#C5AC8E] transition-colors underline underline-offset-2 decoration-white/30">
                +62 89684439993
              </span>
            </a>

            <a href="mailto:emailsaya@gmail.com" className="flex items-center gap-3 group">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0 group-hover:border-[#C5AC8E] transition-colors">
                <Mail size={14} className="text-[#C5AC8E]" />
              </div>
              <span className="text-white/85 text-sm group-hover:text-[#C5AC8E] transition-colors underline underline-offset-2 decoration-white/30">
                emailsaya@gmail.com
              </span>
            </a>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full border border-white/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={14} className="text-[#C5AC8E]" />
              </div>
              <span className="text-white/85 text-sm leading-relaxed underline underline-offset-2 decoration-white/30">
                Nakula Residence No. 17 Kecamatan Ungaran Timur <br />
                Kab. Semarang, Jawa Tengah
              </span>
            </div>
          </div>

          <div className="w-full h-px bg-white/20 mb-5" />

          <p className="text-white/65 text-sm leading-relaxed mb-3 max-w-lg">
            Bagi kami, setiap proyek adalah lembaran baru yang unik, sebuah kanvas kosong yang kami garap dengan standar berkualitas. Kami merumuskan karya melalui tiga tahapan desain yang terukur.
          </p>
          <p className="text-white/65 text-sm leading-relaxed max-w-lg">
            Di sini, setiap teknis, gagasan, hingga kreativitas selalu dapat bergabung dan menyatu. Dalam sebuah bidang diskusi.
          </p>
        </div>

        </div>{/* tutup max-w-3xl */}
      </div>
    </div>
  )
}

export default Kontak