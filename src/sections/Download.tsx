import { Check, Download as DownloadIcon, KeyRound, Lock, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { download } from '../content'

export function Download() {
  const [open, setOpen] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const downloadUrl = `https://studio.goodstuffdesigns.co.za/versions/${download.version}/Goodstuff-Studio-Setup-${download.version}.exe`

  function openPassword() {
    setOpen(true)
    setPassword('')
    setError(false)
  }

  function closePassword() {
    setOpen(false)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (password === download.password) {
      setOpen(false)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `Goodstuff-Studio-Setup-${download.version}.exe`
      link.rel = 'noopener'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } else {
      setError(true)
    }
  }

  return (
    <section id="download" className="scroll-mt-24 border-t border-line py-16 sm:py-22">
      <Container>
        <SectionHeading eyebrow={download.eyebrow} title={download.title} description={download.description} />

        <Reveal className="mt-10 flex justify-center">
          <Button size="lg" onClick={openPassword} className="w-full sm:w-auto">
            <DownloadIcon />
            Download Goodstuff-Studio {download.version}
          </Button>
        </Reveal>

        <Reveal className="mt-6">
          <div className="depth relative mx-auto max-w-[760px] rounded-card bg-surface p-6 shadow-glow">
            <p className="text-center text-[13px] text-faint">{download.passwordNote}</p>
            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Version', value: download.version },
                { label: 'Platform', value: download.platform },
                { label: 'License', value: download.license },
                { label: 'Data', value: download.data },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <dt className="text-[12px] text-faint">{s.label}</dt>
                  <dd className="mt-1 text-[14px] font-medium text-fg">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <div className="mx-auto max-w-[760px]">
            <h3 className="text-[18px] font-semibold tracking-tight">Before you install</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {download.beforeInstall.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14px] leading-relaxed text-muted">
                  <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-[6px] bg-white/[0.08] text-accent">
                    <Check className="size-3" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal className="mt-16">
          <div id="opencode" className="mx-auto max-w-[760px] scroll-mt-24">
            <h3 className="text-[18px] font-semibold tracking-tight">{download.opencodeTitle}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{download.opencodeDescription}</p>
            <ol className="mt-6 flex flex-col gap-6">
              {download.opencodeSteps.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="depth relative grid size-8 shrink-0 place-items-center rounded-[12px] bg-surface text-[13px] font-semibold tabular-nums text-fg">{i + 1}</span>
                    <h4 className="text-[15px] font-semibold tracking-tight">{s.title}</h4>
                  </div>
                  {s.command && (
                    <pre className="depth relative overflow-x-auto rounded-[12px] bg-bg/60 p-4 font-mono text-[12px] text-fg/90">
                      <code>{s.command}</code>
                    </pre>
                  )}
                  <p className="text-[13px] leading-relaxed text-muted">{s.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Container>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={closePassword}
        >
          <div
            className="depth relative w-full max-w-sm rounded-card bg-surface p-6 shadow-glow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="size-4 text-accent" />
                <h3 className="text-[16px] font-semibold tracking-tight">Download password</h3>
              </div>
              <button
                type="button"
                onClick={closePassword}
                className="grid size-8 place-items-center rounded-control text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Enter the password to unlock the download. Need it? Ask Goodstuff-Designs.
            </p>
            <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
              <div className="depth relative flex items-center gap-2 rounded-control-lg bg-bg/60 px-4">
                <KeyRound className="size-4 text-faint" />
                <input
                  type="password"
                  autoFocus
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (error) setError(false)
                  }}
                  placeholder="Password"
                  className="h-12 w-full bg-transparent text-[15px] text-fg placeholder:text-faint focus:outline-none"
                />
              </div>
              {error && (
                <p className="text-[13px] text-accent-3">Incorrect password. Try again.</p>
              )}
              <Button type="submit" className="w-full">
                Unlock &amp; download
              </Button>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}