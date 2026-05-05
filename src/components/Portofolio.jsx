import { useState, useEffect, useCallback } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const tabs = ["Semua", "Architectural Design", "Engineering Draft", "Architectural Visualisation"]

const filterMap = {
  "Semua":                       [0,1,2,3,4,5,6,7,8,9,10],
  "Architectural Design":        [0,3,4,7],
  "Engineering Draft":           [1,5,8],
  "Architectural Visualisation": [2,6,9,10],
}

// Data overlay per foto (index sesuai photos array)
const overlayData = [
  { title: "Residential House", category: "Architectural Design" },
  { title: "Structural Blueprint", category: "Engineering Draft" },
  { title: "Interior Visualisation", category: "Architectural Visualisation" },
  { title: "Modern Villa", category: "Architectural Design" },
  { title: "Commercial Building", category: "Architectural Design" },
  { title: "MEP Drawing", category: "Engineering Draft" },
  { title: "Facade Render", category: "Architectural Visualisation" },
  { title: "Minimalist Home", category: "Architectural Design" },
  { title: "Site Plan Draft", category: "Engineering Draft" },
  { title: "Landscape Render", category: "Architectural Visualisation" },
  { title: "3D Exterior View", category: "Architectural Visualisation" },
]

// Komponen overlay info (muncul saat hover/tap)
const PhotoOverlay = ({ photoIdx }) => {
  const data = overlayData[photoIdx] || { title: "Project", category: "Portfolio" }
  return (
    <div
      className="photo-overlay absolute inset-0 flex flex-col justify-end p-3 md:p-4"
      style={{
        background: "linear-gradient(to top, rgba(10,9,7,0.85) 0%, rgba(10,9,7,0.4) 55%, transparent 100%)",
        opacity: 0,
        transition: "opacity 0.4s ease",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2 mb-2">
        <img
          src="/assets/LogoOverlay.png"
          alt="Logo"
          className="w-6 h-6 rounded-full object-cover flex-shrink-0"
          style={{ border: "1px solid rgba(197,172,142,0.6)" }}
          onError={(e) => {
            // Fallback: lingkaran warna brand jika logo tidak ada
            e.currentTarget.style.display = "none"
            e.currentTarget.nextSibling && (e.currentTarget.nextSibling.style.display = "flex")
          }}
        />
        {/* Fallback logo placeholder */}
        <div
          className="w-6 h-6 rounded-full flex-shrink-0 items-center justify-center hidden"
          style={{ background: "#C5AC8E", border: "1px solid rgba(255,255,255,0.3)" }}
        >
          <span style={{ fontSize: "8px", color: "#fff", fontWeight: "bold" }}>A</span>
        </div>
        <span
          className="text-white/80 font-medium"
          style={{ fontSize: "10px", letterSpacing: "0.05em", fontFamily: "'Tinos', serif" }}
        >
          Arsitek Studio
        </span>
      </div>

      {/* Teks */}
      <p
        className="text-white font-semibold leading-tight"
        style={{ fontSize: "13px", fontFamily: "'Tinos', serif" }}
      >
        {data.title}
      </p>
      <p
        className="text-white/60 mt-0.5"
        style={{ fontSize: "10px", letterSpacing: "0.04em" }}
      >
        {data.category}
      </p>
    </div>
  )
}

// Lightbox component
const Lightbox = ({ photos, indices, startIdx, onClose }) => {
  const [current, setCurrent] = useState(startIdx)

  const prev = useCallback(() => setCurrent(i => (i - 1 + indices.length) % indices.length), [indices])
  const next = useCallback(() => setCurrent(i => (i + 1) % indices.length), [indices])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape")     onClose()
      if (e.key === "ArrowLeft")  prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose, prev, next])

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center"
      style={{ background: "rgba(10,9,7,0.92)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      {/* Tombol close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
        style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)" }}
      >
        <X size={18} className="text-white" />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm">
        {current + 1} / {indices.length}
      </div>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); prev() }}
        className="absolute left-4 md:left-8 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 text-white"
        style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)" }}
        onMouseEnter={e => e.currentTarget.style.background = "#C5AC8E"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
      >
        <ChevronLeft size={20} />
      </button>

      {/* Foto */}
      <div
        className="relative flex items-center justify-center"
        style={{ maxWidth: "85vw", maxHeight: "85vh" }}
        onClick={e => e.stopPropagation()}
      >
        <img
          key={current}
          src={photos[indices[current]]}
          alt=""
          className="rounded-xl shadow-2xl"
          style={{ maxWidth: "85vw", maxHeight: "85vh", objectFit: "contain" }}
        />
      </div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); next() }}
        className="absolute right-4 md:right-8 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 text-white"
        style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)" }}
        onMouseEnter={e => e.currentTarget.style.background = "#C5AC8E"}
        onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
      >
        <ChevronRight size={20} />
      </button>

      {/* Thumbnail strip */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-xs md:max-w-lg px-2">
        {indices.map((photoIdx, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
            className="flex-shrink-0 rounded overflow-hidden transition-all duration-200"
            style={{
              width: "44px", height: "32px",
              outline: i === current ? "2px solid #C5AC8E" : "2px solid transparent",
              opacity: i === current ? 1 : 0.5,
            }}
          >
            <img src={photos[photoIdx]} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

// Kartu foto dengan hover overlay (desktop) — bisa dipakai di grid mana saja
const PhotoCard = ({ src, photoIdx, onClick, style, className = "" }) => {
  return (
    <div
      className={`overflow-hidden rounded-lg relative group cursor-pointer ${className}`}
      style={style}
      onClick={onClick}
    >
      {/* CSS global untuk efek hover overlay — inject sekali saja */}
      <style>{`
        .group:hover .photo-overlay { opacity: 1 !important; }
        .group:hover .photo-img { transform: scale(1.05); filter: brightness(0.88); }
        .photo-img { transition: transform 0.5s ease, filter 0.4s ease; }
      `}</style>

      <img
        src={src}
        alt=""
        className="photo-img w-full h-full object-cover"
      />
      <PhotoOverlay photoIdx={photoIdx} />
    </div>
  )
}

const Portofolio = () => {
  const [activeTab, setActiveTab]     = useState("Semua")
  const [lightbox, setLightbox]       = useState(null)
  const photos = Array.from({ length: 11 }, (_, i) => `/assets/Porto/porto${i + 1}.png`)
  const visible = filterMap[activeTab]

  const openLightbox = (indices, startIdx) => setLightbox({ indices, startIdx })
  const closeLightbox = () => setLightbox(null)

  return (
    <section
      id="portofolio"
      className="relative w-full overflow-hidden bg-[#F6F6F6]"
      style={{ height: "100vh", minHeight: "600px" }}
    >
      {/* Watermark */}
      <img
        src="/assets/Logo3.png" alt=""
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-100"
        style={{ width: "auto", height: "100%", maxHeight: "100%", maxWidth: "none" }}
      />

      <div className="relative z-10 h-full flex flex-col max-w-7xl mx-auto px-6 md:px-8 pt-14 md:pt-16 pb-4">

        {/* Judul */}
        <h2
          data-aos="fade-down"
          style={{ fontFamily: "'Tinos', serif" }}
          className="text-3xl md:text-4xl font-bold text-[#39515B] text-center mb-4 flex-shrink-0"
        >
          PORTOFOLIO
        </h2>

        {/* Tabs */}
        <div className="flex-shrink-0 mb-5" data-aos="fade-up" data-aos-delay="100">
          <div className="hidden sm:flex items-center justify-center gap-6 md:gap-8 overflow-x-auto pb-1">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className="text-xs md:text-sm font-medium pb-1 whitespace-nowrap flex-shrink-0 transition-all duration-200"
                style={{ color: activeTab===tab?"#C5AC8E":"rgba(10,9,7,0.5)", borderBottom: activeTab===tab?"2px solid #C5AC8E":"2px solid transparent" }}>
                {tab}
              </button>
            ))}
          </div>
          <div className="sm:hidden flex flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-5">
              {tabs.slice(0,2).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className="text-xs font-medium pb-1 whitespace-nowrap transition-all duration-200"
                  style={{ color: activeTab===tab?"#C5AC8E":"rgba(10,9,7,0.5)", borderBottom: activeTab===tab?"2px solid #C5AC8E":"2px solid transparent" }}>
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-center gap-5">
              {tabs.slice(2).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className="text-xs font-medium pb-1 whitespace-nowrap transition-all duration-200"
                  style={{ color: activeTab===tab?"#C5AC8E":"rgba(10,9,7,0.5)", borderBottom: activeTab===tab?"2px solid #C5AC8E":"2px solid transparent" }}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* GRID SEMUA */}
        {activeTab === "Semua" && (
          <>
            {/* Desktop Grid */}
            <div className="hidden md:grid flex-1 min-h-0 gap-2"
              style={{ gridTemplateColumns:"1.4fr 1fr 0.85fr 0.85fr", gridTemplateRows:"1fr 1fr 1fr", paddingBottom:"20px" }}>
              {[
                { col:"1", row:"1/span 2", i:0 },
                { col:"2", row:"1", i:1 },
                { col:"3", row:"1", i:2 },
                { col:"4", row:"1", i:3 },
                { col:"2", row:"2", i:4 },
                { col:"3/span 2", row:"2", i:5 },
                { col:"1/span 2", row:"3", i:6 },
                { col:"3", row:"3", i:7 },
                { col:"4", row:"3", i:8 },
              ].map(({ col, row, i }) => (
                <PhotoCard
                  key={i}
                  src={photos[i]}
                  photoIdx={i}
                  style={{ gridColumn:col, gridRow:row }}
                  onClick={() => openLightbox(filterMap["Semua"], i)}
                />
              ))}
            </div>
            {/* Mobile Grid */}
            <MobileGrid photos={photos} indices={filterMap["Semua"]} maxShow={6} onOpen={(idx) => openLightbox(filterMap["Semua"], idx)} />
          </>
        )}

        {/* GRID FILTER */}
        {activeTab !== "Semua" && (
          <>
            {/* Desktop Grid */}
            <div key={activeTab} className="hidden md:block flex-1 min-h-0">
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:"8px", paddingBottom:"20px" }}>
                {visible.map((photoIdx, i) => (
                  <PhotoCard
                    key={photoIdx}
                    src={photos[photoIdx]}
                    photoIdx={photoIdx}
                    style={{ aspectRatio:"4/3" }}
                    onClick={() => openLightbox(visible, i)}
                  />
                ))}
              </div>
            </div>
            {/* Mobile Grid */}
            <MobileGrid photos={photos} indices={visible} maxShow={4} onOpen={(idx) => openLightbox(visible, idx)} />
          </>
        )}

      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          photos={photos}
          indices={lightbox.indices}
          startIdx={lightbox.startIdx}
          onClose={closeLightbox}
        />
      )}
    </section>
  )
}

// Grid mobile dengan overlay "+N" — overlay info selalu tampil (karena tidak ada hover di mobile)
const MobileGrid = ({ photos, indices, maxShow, onOpen }) => {
  const shown      = indices.slice(0, maxShow)
  const hidden     = indices.length - maxShow
  const showOverlay = hidden > 0

  return (
    <div className="md:hidden flex-1 min-h-0">
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:"6px", paddingBottom:"16px" }}>
        {shown.map((photoIdx, i) => {
          const isLast = i === shown.length - 1 && showOverlay
          const data = overlayData[photoIdx] || { title: "Project", category: "Portfolio" }

          return (
            <div
              key={photoIdx}
              className="relative overflow-hidden rounded-lg cursor-pointer"
              style={{ aspectRatio:"1/1" }}
              onClick={() => !isLast && onOpen(i)}
            >
              {/* Foto */}
              <img
                src={photos[photoIdx]}
                alt=""
                className="w-full h-full object-cover transition-transform duration-500"
                style={{ filter: isLast ? "brightness(0.4)" : "none" }}
              />

              {/* Overlay "+N" untuk foto terakhir */}
              {isLast && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-white font-bold text-3xl" style={{ fontFamily:"'Tinos', serif" }}>+{hidden}</span>
                </div>
              )}

              {/* Overlay info — selalu tampil di mobile (tidak perlu hover) */}
              {!isLast && (
                <div
                  className="absolute inset-0 flex flex-col justify-end p-2.5"
                  style={{ background: "linear-gradient(to top, rgba(10,9,7,0.75) 0%, rgba(10,9,7,0.2) 50%, transparent 100%)" }}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <img
                      src="/assets/LogoOverlay.png"
                      alt="Logo"
                      className="w-5 h-5 rounded-full object-cover flex-shrink-0"
                      style={{ border: "1px solid rgba(197,172,142,0.5)" }}
                      onError={(e) => { e.currentTarget.style.display = "none" }}
                    />
                    <span className="text-white/70" style={{ fontSize: "9px", fontFamily: "'Tinos', serif" }}>
                      Arsitek Studio
                    </span>
                  </div>
                  <p className="text-white font-semibold leading-tight" style={{ fontSize: "11px", fontFamily: "'Tinos', serif" }}>
                    {data.title}
                  </p>
                  <p className="text-white/55 mt-0.5" style={{ fontSize: "9px", letterSpacing: "0.03em" }}>
                    {data.category}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Portofolio