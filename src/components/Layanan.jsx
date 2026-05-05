import { useState, useRef } from "react"
import { ArrowRight } from "lucide-react"

const modalData = [
  {
    title: "Architectural Design",
    desc: "Kami memulai dengan brainstorming untuk mendalami visi Anda, yang akan kami tuangkan ke dalam gambar kerja 2D serta visualisasi 3D (eksterior & interior). Agar perencanaan tetap terukur, kami juga menyusun Rencana Anggaran Biaya (RAB) yang transparan sebagai panduan pembangunan Anda."
  },
  {
    title: "Engineering Draft",
    desc: "Melalui proses brainstorming yang mendalam, kami menerjemahkan ide-ide ke dalam gambar kerja 2D. Ini adalah tahap krusial untuk memastikan setiap detail teknis bangunan terencana dengan benar sebelum masuk ke tahap konstruksi."
  },
  {
    title: "Architectural Visualisation",
    desc: "Setelah tahap brainstorming, kami akan menghidupkan ide tersebut melalui 3D render visual untuk bagian eksterior maupun interior."
  },
]

const cards = [
  { num: "01", img: "/assets/asset4.png", label: "Architectural Design" },
  { num: "02", img: "/assets/asset5.png", label: "Engineering Draft" },
  { num: "03", img: "/assets/asset6.png", label: "Architectural Visualisation" },
]

// Ukuran card tetap — tidak mengikuti viewport
const CARD_W = 260   // px, lebar card aktif
const CARD_W_SIDE = 200  // px, lebar card samping
const CARD_H = 420   // px, tinggi card aktif
const CARD_H_SIDE = 360  // px, tinggi card samping
const GAP = 32       // jarak antar card

const Layanan = () => {
  const [active, setActive] = useState(1)
  const [modal, setModal] = useState(null)

  // Drag / swipe
  const dragStart = useRef(null)
  const dragging  = useRef(false)

  const handleDragStart = (e) => {
    dragStart.current = e.type === "touchstart" ? e.touches[0].clientX : e.clientX
    dragging.current = false
  }
  const handleDragMove = (e) => {
    if (dragStart.current === null) return
    const x = e.type === "touchmove" ? e.touches[0].clientX : e.clientX
    if (Math.abs(x - dragStart.current) > 8) dragging.current = true
  }
  const handleDragEnd = (e) => {
    if (dragStart.current === null) return
    const x = e.type === "touchend" ? e.changedTouches[0].clientX : e.clientX
    const diff = dragStart.current - x
    if (Math.abs(diff) > 40) {
      if (diff > 0) setActive((a) => Math.min(cards.length - 1, a + 1)) // geser kiri → next
      else          setActive((a) => Math.max(0, a - 1))                 // geser kanan → prev
    }
    dragStart.current = null
  }

  // Posisi horizontal tiap card (center = tengah area carousel)
  // Kita hitung offset dari tengah
  const getPos = (index) => {
    const diff = index - active
    if (diff === 0)  return 0
    if (diff === -1) return -(CARD_W / 2 + CARD_W_SIDE / 2 + GAP)
    if (diff === 1)  return  (CARD_W / 2 + CARD_W_SIDE / 2 + GAP)
    return diff < 0 ? -1200 : 1200
  }

  return (
    <section
      id="layanan"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#293E48", height: "100vh", minHeight: "600px" }}
    >
      {/* Watermark */}
      <img
        src="/assets/Logo4.png" alt=""
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-100"
        style={{ width: "auto", height: "100%", maxHeight: "100%", maxWidth: "none" }}
      />

      <div className="relative z-10 h-full flex flex-col">

        {/* ── Header ── */}
        <div className="text-center pt-10 md:pt-14 pb-4 md:pb-8 px-4 flex-shrink-0" data-aos="fade-down">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="block w-6 h-px bg-[#C5AC8E]" />
            <span className="text-[#C5AC8E] text-xs md:text-sm tracking-widest">Layanan Kami</span>
            <span className="block w-6 h-px bg-[#C5AC8E]" />
          </div>
          <h2
            style={{ fontFamily: "'Tinos', serif" }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#C5AC8E] leading-tight"
          >
            LAYANAN SESUAI <br className="hidden sm:block" /> KEBUTUHAN ANDA
          </h2>
        </div>

        {/* ── Carousel ── */}
        <div
          className="relative flex-1 w-full select-none"
          data-aos="zoom-in" data-aos-delay="200"
          style={{ overflow: "hidden" }}
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
        >
          {/* Container semua card — center absolute */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ pointerEvents: "none" }}
          >
            {cards.map((card, index) => {
              const isActive = index === active
              const w = isActive ? CARD_W : CARD_W_SIDE
              const h = isActive ? CARD_H : CARD_H_SIDE
              const offsetX = getPos(index)

              return (
                <div
                  key={index}
                  onClick={() => {
                    if (!dragging.current) {
                      if (index !== active) setActive(index)
                    }
                  }}
                  style={{
                    position: "absolute",
                    width:  `${w}px`,
                    height: `${h}px`,
                    transform: `translateX(${offsetX}px)`,
                    transition: "all 0.45s cubic-bezier(0.4, 0, 0.2, 1)",
                    zIndex: isActive ? 30 : 20,
                    opacity: isActive ? 1 : 0.55,
                    filter: isActive ? "blur(0px) brightness(1)" : "blur(2px) brightness(0.6)",
                    cursor: isActive ? "default" : "pointer",
                    pointerEvents: "auto",
                    flexShrink: 0,
                  }}
                >
                  {/* Card foto — angka menempel pojok kiri atas */}
                  <div
                    className="relative w-full h-full overflow-visible"
                  >
                  {/* Angka tepat di pojok kiri atas card, di atas clipPath */}
                  <p
                    className="absolute text-white font-bold leading-none select-none"
                    style={{
                      fontFamily: "'Tinos', serif",
                      fontSize: isActive ? "4.5rem" : "3.5rem",
                      top: 0,
                      left: 0,
                      zIndex: 10,
                      lineHeight: 1,
                      textShadow: "0 2px 16px rgba(0,0,0,0.6)",
                      transition: "font-size 0.45s",
                    }}
                  >
                    {card.num}
                  </p>

                  {/* Card foto — clipPath segitiga sama kaki (x% sama dengan y%) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{
                      clipPath: "polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 25%)",
                    }}
                  >
                    <img
                      src={card.img}
                      alt={card.label}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                    {/* Label + tombol hanya di card aktif */}
                    {isActive && (
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="text-white font-bold text-base mb-3 leading-snug">
                          {card.label}
                        </h3>
                        <button
                          onClick={(e) => { e.stopPropagation(); setModal(index) }}
                          className="inline-flex items-center gap-2 bg-[#C5AC8E]/80 hover:bg-[#C5AC8E] text-white text-xs font-medium px-4 py-2 rounded transition-all duration-200"
                        >
                          Selengkapnya <ArrowRight size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Dots ── */}
        <div className="flex items-center justify-center gap-2 pb-8 flex-shrink-0">
          {cards.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width:           i === active ? "24px" : "8px",
                height:          "8px",
                backgroundColor: i === active ? "#C5AC8E" : "rgba(197,172,142,0.35)",
              }}
            />
          ))}
        </div>

      </div>

      {/* ── Modal ── */}
      {modal !== null && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          style={{ background: "rgba(10,9,7,0.7)", backdropFilter: "blur(5px)" }}
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 md:p-10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F6F6F6] hover:bg-[#EAE0D6] flex items-center justify-center text-xl font-bold text-[#39515B] transition-colors"
            >
              ×
            </button>
            <div className="flex items-center gap-4 mb-5">
              <span
                className="text-[#C5AC8E] font-bold leading-none"
                style={{ fontFamily: "'Tinos', serif", fontSize: "3.5rem" }}
              >
                {cards[modal].num}
              </span>
              <div className="w-px h-12 bg-[#EAE0D6] flex-shrink-0" />
              <h3
                className="text-[#39515B] font-bold text-lg leading-tight"
                style={{ fontFamily: "'Tinos', serif" }}
              >
                {modalData[modal].title}
              </h3>
            </div>
            <div className="w-full h-px bg-[#EAE0D6] mb-5" />
            <p className="text-[#0A0907]/70 text-sm leading-relaxed">
              {modalData[modal].desc}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export default Layanan