import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { AgentsBanner } from './AgentsBanner'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { whatsNew } from '../content'
import { cx } from '../lib/cx'

const COMMITS = ['a1b2c3d', '9e8f7a6', '3b2c1d4']

export function WhatsNew() {
  const [active, setActive] = useState(0)
  const highlight = whatsNew.highlights[active]

  return (
    <section id="whatsnew" className="scroll-mt-24 border-t border-line py-16 sm:py-22">
      <Container>
        <AgentsBanner />
        <SectionHeading eyebrow={whatsNew.eyebrow} title={whatsNew.title} description={whatsNew.description} />

        <div className="mt-12 grid gap-6 lg:grid-cols-[300px_1fr]">
          <Reveal>
            <div className="depth relative overflow-hidden rounded-card bg-surface shadow-glow">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[11px] text-faint">goodstuff-studio - zsh</span>
              </div>
              <div className="p-4 font-mono text-[12px]">
                <p className="text-faint">$ git log --oneline --decorate v5.7.1</p>
                <ul className="mt-3 flex flex-col gap-1">
                  <li className="flex items-start gap-2 text-accent-2">
                    <span className="text-faint">*</span>
                    <span className="text-accent">tag: v5.7.1</span>
                    <span className="text-fg">Version 5, in a diff</span>
                  </li>
                  {whatsNew.highlights.map((h, i) => (
                    <li key={h.title}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className={cx(
                          'flex w-full items-start gap-2 rounded-control px-2 py-1 text-left transition-colors',
                          i === active ? 'bg-white/[0.06] text-fg' : 'text-muted hover:bg-white/[0.03] hover:text-fg',
                        )}
                      >
                        <span className="text-faint">*</span>
                        <span className="text-accent-2">{COMMITS[i]}</span>
                        <span className="truncate">{h.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-faint">$ git show --stat {COMMITS[active]}</p>
                <p className="mt-1 text-muted"> {whatsNew.changelog.length} files changed, {whatsNew.changelog.length} insertions(+)</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="depth relative overflow-hidden rounded-card bg-surface shadow-glow">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[11px] text-faint">commit {COMMITS[active]}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="p-4 font-mono text-[12px]"
                >
                  <p className="text-faint">commit {COMMITS[active]} (HEAD to main, tag: v5.7.1)</p>
                  <p className="text-muted">Author: Goodstuff-Designs &lt;studio@goodstuffdesigns.co.za&gt;</p>
                  <p className="text-muted">Date:   {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  <p className="mt-3 text-fg font-semibold">{highlight.title}</p>
                  <p className="mt-1 text-muted leading-relaxed">{highlight.description}</p>
                  <div className="mt-4 border-t border-line pt-3">
                    <p className="text-faint">diff --git a/CHANGELOG.md b/CHANGELOG.md</p>
                    <p className="text-faint">@@ -1,0 +1,{highlight.bullets.length} @@</p>
                    <ul className="mt-2 flex flex-col">
                      {highlight.bullets.map((b, i) => (
                        <li key={b} className="flex gap-2 leading-relaxed">
                          <span className="w-8 shrink-0 text-right text-faint tabular-nums">{i + 1}</span>
                          <span className="text-accent">+</span>
                          <span className="text-fg/90">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6">
          <div className="depth relative overflow-hidden rounded-card bg-surface shadow-glow">
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[11px] text-faint">git diff v5.4.6..v5.7.1 -- CHANGELOG.md</span>
            </div>
            <div className="p-4 font-mono text-[12px]">
              <p className="text-faint">--- a/CHANGELOG.md</p>
              <p className="text-faint">+++ b/CHANGELOG.md</p>
              <p className="mt-2 text-faint">@@ -0,0 +1,{whatsNew.changelog.length} @@</p>
              <ul className="mt-2 flex flex-col">
                {whatsNew.changelog.map((c, i) => (
                  <li key={c} className="flex gap-2 leading-relaxed">
                    <span className="w-8 shrink-0 text-right text-faint tabular-nums">{i + 1}</span>
                    <span className="text-accent">+</span>
                    <span className="text-muted">{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-accent-2">~~~ {whatsNew.also.join(' · ')}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
