import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/sections/Hero'
import MarketCoverage from '@/sections/MarketCoverage'
import ApiDemo from '@/sections/ApiDemo'
import Pricing from '@/sections/Pricing'

export default function Home() {
  return (
    <div className="gridbg min-h-screen bg-[#030712] text-[#f8fafc]">
      <Navbar />
      <main>
        <Hero />
        <MarketCoverage />
        <ApiDemo />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
