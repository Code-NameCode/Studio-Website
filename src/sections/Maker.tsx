import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { maker } from '../content'

export function Maker() {
  return (
    <section id="maker" className="scroll-mt-24 border-t border-line py-16 sm:py-22">
      <Container>
        <SectionHeading eyebrow={maker.eyebrow} title={maker.title} description={maker.subtitle} />
        <Reveal className="mx-auto mt-6 max-w-2xl text-center">
          <p className="text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">{maker.description}</p>
        </Reveal>
      </Container>
    </section>
  )
}
