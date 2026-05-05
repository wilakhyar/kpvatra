import Beranda from "./components/Beranda"
import Layanan from "./components/Layanan"
import Navbar from "./components/Navbar"
import TentangKami from "./components/TentangKami"
import Value from "./components/Value"
import Portofolio from "./components/Portofolio"
import Kontak from "./components/Kontak"
import Footer from "./components/Footer"
import useAOS from "./useAOS"
import "./aos.css"

function App() {
  useAOS()

  return (
    <>
      <Navbar />
      <Beranda />
      <TentangKami />
      <Value />
      <Layanan />
      <Portofolio />
      <Kontak />
      <Footer />
    </>
  )
}

export default App