import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect, useCallback } from "react"

const slides = [
  { src: "/assets/beranda1.png", alt: "Vastra Project 1" },
  { src: "/assets/beranda2.png", alt: "Vastra Project 2" },
  { src: "/assets/beranda3.png", alt: "Vastra Project 3" },
  { src: "/assets/beranda4.png", alt: "Vastra Project 4" },
]

const INTERVAL = 4500

const Beranda = () => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused]   = useState(false)

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, INTERVAL)
    return () => clearInterval(timer)
  }, [paused, next])

  return (
    <section
      id="beranda"
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >

      {/* ── Slides ── */}
      {slides.map((slide, index) => (
        <img
          key={index}
          src={slide.src}
          alt={slide.alt}
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700"
          style={{ opacity: index === current ? 1 : 0, zIndex: index === current ? 1 : 0 }}
        />
      ))}

      {/* Overlay #293E48 opacity 80% */}
      <div
        className="absolute inset-0"
        style={{ zIndex: 2, backgroundColor: "rgba(41,62,72,0.80)" }}
      />

      {/* ── Konten ── */}
      <div className="relative h-full flex items-center px-6 sm:px-10 md:px-16 max-w-7xl mx-auto" style={{ zIndex: 3 }}>
        <div className="max-w-xs sm:max-w-sm md:max-w-xl" data-aos="fade-right">

          <h1
            className="text-white text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 md:mb-6"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Vastra Mewujudkan Ruang, Membangun Kepercayaan
          </h1>

          <p className="text-white/80 text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
            Kami berkomitmen memberikan layanan konstruksi berkualitas dengan pengerjaan profesional dan hasil yang dapat dipercaya.
          </p>

          <button
            onClick={() => document.getElementById("kontak").scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 border border-white text-white px-5 md:px-6 py-2.5 md:py-3 text-sm font-medium hover:bg-[#C5AC8E] hover:border-[#C5AC8E] transition-all duration-200 rounded-sm"
          >
            Hubungi Kami
            <ArrowRight size={15} strokeWidth={2} />
          </button>

        </div>
      </div>

      {/* ── Arrow Kiri ── */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-200"
        style={{
          zIndex: 4,
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.35)",
          backdropFilter: "blur(4px)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#C5AC8E")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
        aria-label="Slide sebelumnya"
      >
        <ChevronLeft size={18} />
      </button>

      {/* ── Arrow Kanan ── */}
      <button
        onClick={next}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all duration-200"
        style={{
          zIndex: 4,
          background: "rgba(255,255,255,0.15)",
          border: "1px solid rgba(255,255,255,0.35)",
          backdropFilter: "blur(4px)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#C5AC8E")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
        aria-label="Slide berikutnya"
      >
        <ChevronRight size={18} />
      </button>

      {/* ── Dots ── */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2"
        style={{ zIndex: 4 }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width:           i === current ? "28px" : "8px",
              height:          "8px",
              backgroundColor: i === current ? "#C5AC8E" : "rgba(255,255,255,0.5)",
            }}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Progress bar ── */}
      {!paused && (
        <div
          key={current}
          className="absolute bottom-0 left-0 h-[3px]"
          style={{
            zIndex: 4,
            backgroundColor: "#C5AC8E",
            animation: `slideProgress ${INTERVAL}ms linear`,
          }}
        />
      )}

      <style>{`
        @keyframes slideProgress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>

      {/* ── Wave pemisah ── */}
      <div
        className="absolute bottom-0 left-0 w-full overflow-hidden leading-none"
        style={{ zIndex: 5 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full block" style={{ height: "160px" }} preserveAspectRatio="none">
          <path fill="#f6f6f6" fillOpacity="1" d="M0,160L12.6,160C25.3,160,51,160,76,181.3C101.1,203,126,245,152,272C176.8,299,202,309,227,288C252.6,267,278,213,303,160C328.4,107,354,53,379,53.3C404.2,53,429,107,455,138.7C480,171,505,181,531,154.7C555.8,128,581,64,606,80C631.6,96,657,192,682,202.7C707.4,213,733,139,758,128C783.2,117,808,171,834,186.7C858.9,203,884,181,909,176C934.7,171,960,181,985,202.7C1010.5,224,1036,256,1061,250.7C1086.3,245,1112,203,1137,176C1162.1,149,1187,139,1213,144C1237.9,149,1263,171,1288,176C1313.7,181,1339,171,1364,170.7C1389.5,171,1415,181,1427,186.7L1440,192L1440,320L1427.4,320C1414.7,320,1389,320,1364,320C1338.9,320,1314,320,1288,320C1263.2,320,1238,320,1213,320C1187.4,320,1162,320,1137,320C1111.6,320,1086,320,1061,320C1035.8,320,1011,320,985,320C960,320,935,320,909,320C884.2,320,859,320,834,320C808.4,320,783,320,758,320C732.6,320,707,320,682,320C656.8,320,632,320,606,320C581.1,320,556,320,531,320C505.3,320,480,320,455,320C429.5,320,404,320,379,320C353.7,320,328,320,303,320C277.9,320,253,320,227,320C202.1,320,177,320,152,320C126.3,320,101,320,76,320C50.5,320,25,320,13,320L0,320Z"/>
        </svg>
      </div>

    </section>
  )
}

export default Beranda