import Header from '@/components/Header'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import WhyUrbanGlide from '@/components/WhyUrbanGlide'
import Services from '@/components/Services'
import Coverage from '@/components/Coverage'
import Footer from '@/components/Footer'
import MidCTA from '@/components/MidCTA'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <HowItWorks />
      <WhyUrbanGlide />
      <Services />
      <Coverage />
      <MidCTA />
      <Footer />
    </main>
  )
}
