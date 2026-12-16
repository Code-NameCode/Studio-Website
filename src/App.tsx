import { Cta } from './sections/Cta'
import { Download } from './sections/Download'
import { Faq } from './sections/Faq'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Maker } from './sections/Maker'
import { LogoCloud } from './sections/LogoCloud'
import { Nav } from './sections/Nav'
import { Pricing } from './sections/Pricing'
import { Showcase } from './sections/Showcase'
import { Steps } from './sections/Steps'
import { WhatsNew } from './sections/WhatsNew'

// The page is a stack of independent sections. Remove or reorder freely;
// copy for each lives in src/content.ts.
export function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoCloud />
        <Features />
        <Steps />
        <Showcase />
        <WhatsNew />
        <Pricing />
        <Download />
        <Faq />
        <Maker />
        <Cta />
      </main>
      <Footer />
    </>
  )
}