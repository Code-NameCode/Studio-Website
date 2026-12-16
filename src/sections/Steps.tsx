import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../content'

// Logos shown per step (Under the hood). Index matches steps.items order.
const stepLogos: string[][] = [
  ['pi.svg'],
  ['opencode.svg'],
  ['goodstuff-bot.svg'],
  ['hermes.svg', 'codex.svg', 'cline.svg', 'kimi.svg'],
]

export function Steps() {
  return (
    <section id="how" className="scroll-mt-24 border-t border-line py-16 sm:py-22">
      <Container>
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} description={steps.description} />
        <ol className="relative mt-14 grid gap-6 md:grid-cols-2">
          {steps.items.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="depth group relative flex h-full flex-col gap-4 rounded-card bg-surface p-6 shadow-glow transition-all duration-300 ease-out hover:-translate-y-1.5 hover:[--depth-edge:rgb(16_185_129/0.6)] hover:shadow-[0_24px_60px_-15px_rgb(16_185_129/0.4)]">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-accent/15 text-[14px] font-semibold tabular-nums text-accent transition-colors group-hover:bg-accent/25">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-[17px] font-semibold tracking-tight transition-colors group-hover:text-accent-2">{step.title}</h3>
                </div>
                <p className="text-[15px] leading-relaxed text-muted">{step.description}</p>
                {i === 1 && (
                  <a
                    href="#opencode"
                    className="inline-block text-[14px] font-medium text-accent [text-shadow:0_0_8px_rgb(16_185_129/0.65)] transition-colors hover:text-accent-2"
                  >
                    Setup OpenCode
                  </a>
                )}
                {stepLogos[i]?.length ? (
                  <div className="mt-auto flex items-center justify-center gap-3 pt-4">
                    {stepLogos[i].map((src) => (
                      <img
                        key={src}
                        src={`/logos/${src}`}
                        alt={src.replace(/\.[^.]+$/, '').replace(/-/g, ' ')}
                        className={src === 'goodstuff-bot.svg' ? 'h-8 w-auto max-w-[72px] object-contain opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110' : 'h-6 w-auto max-w-[60px] object-contain opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110'}
                        loading="lazy"
                      />
                    ))}
                  </div>
                ) : null}
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}