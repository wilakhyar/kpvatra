// Hook animasi scroll sederhana — tanpa library eksternal
// Cara pakai: tambahkan className "aos" + "aos-fade-up" / "aos-fade-down" / "aos-fade-left" / "aos-fade-right" / "aos-zoom-in"
// Atau pakai data-aos="fade-up" data-aos-delay="200" seperti AOS asli

import { useEffect } from "react"

const useAOS = () => {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-aos]")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el    = entry.target
            const delay = parseInt(el.getAttribute("data-aos-delay") || "0")
            setTimeout(() => {
              el.classList.add("aos-animate")
            }, delay)
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default useAOS