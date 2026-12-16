import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { features } from '../content'

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-16 sm:py-22">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.06} className="h-full">
              <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface p-6 shadow-glow transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_24px_50px_-12px_rgb(16_185_129/0.45)] hover:[--depth-edge:rgb(16_185_129/0.5)]">
                {/* sweeping accent bar on hover */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent via-accent-2 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <div className="mb-4 grid size-10 place-items-center rounded-[12px] bg-white/[0.06] text-[20px] transition-all duration-300 ease-out group-hover:scale-110 group-hover:rotate-6 group-hover:bg-accent/20">
                  {item.icon}
                </div>
                <h3 className="text-[16px] font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent-2">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted transition-colors duration-300 group-hover:text-fg/80">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}