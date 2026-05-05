import { useState } from "react"

const values = [
  {
    img:      "/assets/asset1.png",
    label:    "Pilar Pertama",
    title:    "TATAG",
    desc:     "Memiliki keberanian dan kemantapan dalam mengambil setiap keputusan desain maupun teknik.",
    bg:       "#39515B",
    accent:   "#C5AC8E",
    textColor:"#ffffff",
    imgSide:  "right",
  },
  {
    img:      "/assets/asset2.png",
    label:    "Pilar Kedua",
    title:    "TETEG",
    desc:     "Menjamin setiap struktur yang kami bangun bersifat kokoh, stabil, dan dapat diandalkan dalam jangka panjang.",
    bg:       "#EAE0D6",
    accent:   "#39515B",
    textColor:"#39515B",
    imgSide:  "left",
  },
  {
    img:      "/assets/asset3.png",
    label:    "Pilar Ketiga",
    title:    "TUTUG",
    desc:     "Memegang komitmen penuh untuk menyelesaikan setiap pekerjaan secara tuntas dan bertanggung jawab hingga akhir.",
    bg:       "#293E48",
    accent:   "#C5AC8E",
    textColor:"#ffffff",
    imgSide:  "right",
  },
]

const Value = () => {
  const [tilted, setTilted] = useState(null)

  return (
    <section
      id="value"
      className="w-full relative"
      style={{ height:"100vh", minHeight:"600px", backgroundColor:"#F6F6F6" }}
    >
      {/* Watermark */}
      <img
        src="/assets/Logo3.png" alt=""
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
        style={{ width:"auto", height:"100%", maxHeight:"100%", maxWidth:"none", zIndex:0, opacity:1.00 }}
      />

      <div className="relative h-full flex flex-col max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12" style={{ zIndex:1 }}>

        {/* Judul */}
        <div className="text-center mb-4 md:mb-6 flex-shrink-0" data-aos="fade-down">
          <h2 style={{ fontFamily:"'Tinos', serif" }}
              className="text-2xl md:text-4xl font-bold text-[#39515B] mb-1">
            VALUE KAMI
          </h2>
          <p className="text-xs md:text-sm text-[#0A0907]/60">Workflow kami berlandaskan pada tiga pilar utama.</p>
        </div>

        {/* Cards wrapper — overflow visible, zIndex dibalik agar card atas selalu di depan */}
        <div className="flex flex-col gap-2 md:gap-4 flex-1 min-h-0" style={{ overflow:"visible", position:"relative", zIndex:2 }}>
          {values.map((item, index) => {
            const isTilted  = tilted === index
            const isImgLeft = item.imgSide === "left"
            const defaultRotate = isImgLeft ? "3deg"  : "-3deg"
            const tiltedRotate  = isImgLeft ? "10deg" : "-10deg"

            return (
              <div
                key={index}
                className="relative flex-1 min-h-0 rounded-xl md:rounded-2xl cursor-pointer"
                style={{
                  backgroundColor: item.bg,
                  overflow: "visible",
                  // card atas zIndex lebih tinggi agar fotonya bisa melayang tanpa masalah
                  zIndex: isTilted ? 20 : (values.length - index) + 2,
                }}
                onClick={() => setTilted(tilted === index ? null : index)}
                data-aos={isImgLeft ? "fade-right" : "fade-left"}
                data-aos-delay={String(index * 120)}
              >
                {/* Tidak ada dekorasi — kotak warna solid saja */}

                {/* Teks desktop */}
                <div className="hidden md:flex relative h-full items-center rounded-2xl overflow-hidden" style={{ zIndex:2 }}>
                  <div className={`flex flex-col justify-center py-5 flex-1
                    ${isImgLeft ? "pl-52 lg:pl-60 pr-8" : "pl-8 pr-52 lg:pr-60"}`}>
                    <p className="text-xs font-semibold tracking-widest mb-2 uppercase" style={{ color:item.accent }}>
                      {item.label}
                    </p>
                    <div className="flex items-center gap-4 mb-1">
                      <h3 style={{ fontFamily:"'Tinos', serif", color:item.textColor }}
                          className="font-bold text-4xl lg:text-5xl leading-none flex-shrink-0">
                        {item.title}
                      </h3>
                      <div className="w-px self-stretch" style={{ backgroundColor:item.accent, opacity:0.6 }} />
                      <p style={{ color:item.textColor }} className="text-xs lg:text-sm leading-relaxed max-w-xs opacity-80">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* FOTO DESKTOP — timbul sedikit, tidak menyenggol kotak lain */}
                <div
                  className="hidden md:block absolute"
                  style={{
                    width:           "clamp(120px, 13vw, 180px)",
                    height:          "105%",   // timbul 2.5% atas bawah saja
                    top:             "-2.5%",
                    ...(isImgLeft ? { left:"16px" } : { right:"16px" }),
                    zIndex:          100,
                    transition:      "transform 0.45s cubic-bezier(0.34,1.56,0.64,1)",
                    transform:       isTilted
                      ? `rotate(${tiltedRotate}) scale(1.05)`
                      : `rotate(${defaultRotate}) scale(1)`,
                    transformOrigin: "center bottom",
                    pointerEvents:   "none",
                  }}
                >
                  <div className="w-full h-full overflow-hidden shadow-2xl"
                    style={{ borderRadius:"12px", border:`2px solid ${item.accent}55` }}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover"
                      style={{ transition:"transform 0.45s ease", transform: isTilted ? "scale(1.07)" : "scale(1)" }}
                    />
                    <div className="absolute inset-0 pointer-events-none"
                      style={{ background:`linear-gradient(to top, ${item.bg}66 0%, transparent 55%)` }}
                    />
                  </div>
                </div>

                {/* Mobile — foto di kanan/kiri, rata tepi dalam kotak */}
                <div className="md:hidden relative h-full flex items-stretch rounded-xl overflow-hidden" style={{ zIndex:2 }}>

                  {/* Foto di kiri */}
                  {isImgLeft && <MobilePhoto item={item} isTilted={isTilted} isImgLeft={true} />}

                  {/* Teks */}
                  <div className="flex-1 flex flex-col justify-center px-4 py-4 min-w-0">
                    <p className="text-[10px] font-semibold tracking-widest mb-1 uppercase" style={{ color:item.accent }}>
                      {item.label}
                    </p>
                    <h3 style={{ fontFamily:"'Tinos', serif", color:item.textColor }}
                        className="font-bold text-2xl leading-none mb-2">{item.title}</h3>
                    <div className="w-8 h-0.5 mb-2 rounded-full" style={{ backgroundColor:item.accent }} />
                    <p style={{ color:item.textColor }} className="text-[11px] leading-relaxed opacity-80">{item.desc}</p>
                  </div>

                  {/* Foto di kanan */}
                  {!isImgLeft && <MobilePhoto item={item} isTilted={isTilted} isImgLeft={false} />}
                </div>

              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const MobilePhoto = ({ item, isTilted, isImgLeft }) => (
  <div className="relative flex-shrink-0 overflow-hidden"
    style={{
      width: "40%",
      transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
      transform: isTilted ? `scale(1.03)` : "scale(1)",
    }}>
    <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
    {/* Gradasi fade di sisi dalam agar menyatu dengan warna kotak */}
    <div className="absolute inset-0 pointer-events-none"
      style={{
        background: `linear-gradient(to ${isImgLeft ? "right" : "left"}, transparent 60%, ${item.bg} 100%)`,
      }}
    />
  </div>
)

export default Value