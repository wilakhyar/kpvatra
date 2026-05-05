import { Eye, Target, Users } from "lucide-react"

const cards = [
  {
    icon: <Eye size={22} />,
    title: "VISI",
    desc: "Menjadi kekuatan kreatif kolektif yang mendefinisikan ulang batasan arsitektur melalui desain yang progresif dan kolaboratif."
  },
  {
    icon: <Target size={22} />,
    title: "MISI",
    points: [
      "Memprioritaskan desain berbasis tim untuk menghadirkan solusi spasial yang komprehensif.",
      "Menyatukan visi klien dengan keahlian teknis tim untuk menciptakan karya yang personal sekaligus profesional.",
      "Mengeksplorasi materialitas dan teknologi untuk melampaui standar desain saat ini.",
    ]
  },
  {
    icon: <Users size={22} />,
    title: "PENDEKATAN",
    numbered: [
      { label: "REKA", desc: "Menggali dan merumuskan konsep di atas kanvas" },
      { label: "RUPA", desc: "Merancang karya dalam sentuhan humanis dan personal." },
      { label: "RAGA", desc: "Mewujudkan setiap garis pada rancangan menjadi satu kesatuan unit yang utuh." },
    ]
  },
]

const TentangKami = () => {
  return (
    <>
      <style>{`
        .vmc-card {
          background-color: #ffffff;
          border: 1px solid #E5E7EB;
          border-radius: 1rem;
          padding: 1.75rem;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: default;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          height: 100%;
        }
        .vmc-card:hover {
          background-color: #39515B;
          border-color: #39515B;
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 28px 60px rgba(57,81,91,0.25);
          position: relative;
          z-index: 10;
        }
        .vmc-icon {
          width: 48px;
          height: 48px;
          border-radius: 0.75rem;
          background-color: #39515B;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #ffffff;
          transition: background-color 0.35s ease;
        }
        .vmc-card:hover .vmc-icon {
          background-color: rgba(255,255,255,0.15);
        }
        .vmc-title {
          font-family: 'Tinos', serif;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.06em;
          color: #39515B;
          transition: color 0.35s ease;
          margin-bottom: 0.75rem;
        }
        .vmc-card:hover .vmc-title { color: #ffffff; }
        .vmc-divider {
          height: 1px;
          background-color: #E5E7EB;
          transition: background-color 0.35s ease;
        }
        .vmc-card:hover .vmc-divider { background-color: rgba(255,255,255,0.25); }
        .vmc-text {
          font-size: 0.8rem;
          line-height: 1.65;
          color: rgba(10,9,7,0.6);
          transition: color 0.35s ease;
        }
        .vmc-card:hover .vmc-text { color: rgba(255,255,255,0.85); }
        .vmc-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 6px;
          background-color: #C5AC8E;
          transition: background-color 0.35s ease;
        }
        .vmc-card:hover .vmc-dot { background-color: rgba(255,255,255,0.55); }
        .vmc-num {
          color: #C5AC8E;
          font-weight: 700;
          font-size: 0.75rem;
          min-width: 18px;
          flex-shrink: 0;
          transition: color 0.35s ease;
        }
        .vmc-card:hover .vmc-num { color: rgba(255,255,255,0.45); }
        .vmc-label {
          font-weight: 700;
          color: #39515B;
          transition: color 0.35s ease;
        }
        .vmc-card:hover .vmc-label { color: #ffffff; }
      `}</style>

      <section
        id="tentang-kami"
        className="w-full pt-12 pb-20 md:pb-28"
        style={{ backgroundColor: "#f6f6f6" }}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-8">

          {/* Label */}
          <div className="flex items-center justify-center gap-3 mb-5" data-aos="fade-down">
            <span className="block w-8 h-px bg-[#39515B]/40" />
            <span className="text-[#39515B]/60 text-xs tracking-[0.2em] uppercase" style={{ fontFamily: "'Tinos', serif" }}>
              Inilah Vastra
            </span>
            <span className="block w-8 h-px bg-[#39515B]/40" />
          </div>

          {/* Judul */}
          <h2
            data-aos="fade-down"
            data-aos-delay="80"
            style={{ fontFamily: "'Tinos', serif" }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#39515B] leading-tight text-center mb-5"
          >
            MENCIPTAKAN KEUNGGULAN <br className="hidden sm:block" /> DI SETIAP PROYEK
          </h2>

          {/* Deskripsi */}
          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="text-[#0A0907]/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed text-center mb-14 md:mb-16"
          >
            CV Vastra menghadirkan layanan berkualitas dengan profesionalisme dan ketepatan
            waktu, serta berkomitmen menjadi mitra terpercaya bagi setiap klien.
          </p>

          {/* Cards — items-stretch agar tinggi sama */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {cards.map((card, index) => (
              <div
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={String(index * 100)}
                className="vmc-card"
              >
                {/* Ikon */}
                <div className="vmc-icon">{card.icon}</div>

                {/* Judul + garis */}
                <div>
                  <p className="vmc-title">{card.title}</p>
                  <div className="vmc-divider" />
                </div>

                {/* VISI */}
                {card.desc && <p className="vmc-text">{card.desc}</p>}

                {/* MISI */}
                {card.points && (
                  <ul className="flex flex-col gap-3">
                    {card.points.map((p, i) => (
                      <li key={i} className="flex gap-2 vmc-text">
                        <span className="vmc-dot" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* PENDEKATAN */}
                {card.numbered && (
                  <ol className="flex flex-col gap-3">
                    {card.numbered.map((item, i) => (
                      <li key={i} className="flex gap-2 vmc-text">
                        <span className="vmc-num">{i + 1}.</span>
                        <span>
                          <span className="vmc-label">{item.label}</span>
                          {" : "}{item.desc}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}

export default TentangKami