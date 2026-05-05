import { useState, useEffect, useRef } from "react"
import { Menu, X } from "lucide-react"

const Navbar = () => {
  const [active, setActive] = useState("Beranda")
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastScrollY = useRef(0)

  const navLinks = [
    { label: "Beranda", id: "beranda" },
    { label: "Tentang Kami", id: "tentang-kami" },
    { label: "Value", id: "value" },
    { label: "Layanan", id: "layanan" },
    { label: "Portofolio", id: "portofolio" },
    { label: "Kontak", id: "kontak" },
  ]

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY

      // Background berubah setelah 50px
      setScrolled(currentY > 50)

      // Sembunyikan saat scroll ke bawah, tampilkan saat scroll ke atas
      if (currentY > lastScrollY.current && currentY > 80) {
        setVisible(false)
        setMenuOpen(false)
      } else {
        setVisible(true)
      }

      lastScrollY.current = currentY
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleClick = (link) => {
    setActive(link.label)
    setMenuOpen(false)
    const el = document.getElementById(link.id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav className={`w-full fixed top-0 left-0 z-50 transition-all duration-300
      ${scrolled ? "bg-[#39515B]/95 backdrop-blur-md shadow-md" : "bg-transparent"}
      ${visible ? "translate-y-0" : "-translate-y-full"}`}>

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex items-center justify-between">

        <img src="/assets/Logo2.png" alt="Vastra Logo" className="h-10 md:h-12 object-contain" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleClick(link)}
                className={`text-white text-sm font-medium transition-all duration-200 pb-1
                  ${active === link.label
                    ? "border-b-2 border-[#C5AC8E]"
                    : "hover:border-b-2 hover:border-white/60"}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#39515B]/97 backdrop-blur-md px-6 pb-6">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleClick(link)}
                  className={`text-white text-sm font-medium w-full text-left py-2 border-b border-white/10 transition-colors
                    ${active === link.label ? "text-[#C5AC8E]" : "hover:text-[#C5AC8E]"}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}

export default Navbar