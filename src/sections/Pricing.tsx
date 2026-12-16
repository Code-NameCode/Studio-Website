import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { pricing } from '../content'

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-16 sm:py-22">
      <div className="mb-8 border-t border-line" />
      <Container>
        {/* Terminal header */}
        <div className="depth relative overflow-hidden rounded-card bg-surface shadow-glow">
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-[11px] text-faint">~/goodstuff $ cat pricing.md</span>
            <span className="ml-auto font-mono text-[11px] text-faint">BYOK · ZAR</span>
          </div>
          <div className="p-6 sm:p-10">
            <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} description={pricing.description} />
            <p className="mt-3 text-center font-mono text-[12px] text-faint">
              Bring your own AI keys. All prices in South African Rand.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}