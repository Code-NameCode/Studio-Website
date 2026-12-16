const agentLogos = [
  'amp-cli.svg',
  'antigravity-cli.svg',
  'claude.svg',
  'codebuddy.svg',
  'codex.svg',
  'command-code.svg',
  'copilot.svg',
  'empryo.svg',
  'factory-droid.svg',
  'freebuff.svg',
  'gemini.svg',
  'grok-build.svg',
  'hermes.svg',
  'cline.svg',
  'kilocode.svg',
  'kimi.svg',
  'kiro.svg',
  'mastra.svg',
  'goodstuff-bot.svg',
  'omp.svg',
  'opencode.svg',
  'pi.svg',
  'qoder.svg',
  'roocode.svg',
  'v0.svg',
  'zcode.png',
]

function agentName(src: string) {
  return src
    .replace(/\.[^.]+$/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export function AgentsBanner() {
  const doubled = [...agentLogos, ...agentLogos]
  return (
    <div className="mb-10">
      <p className="text-center text-[13px] text-faint">Connect any Agent!</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-12 px-6 py-10 pr-12">
          {doubled.map((src, i) => (
            <li
              key={`${src}-${i}`}
              className="group relative flex items-center opacity-70 transition-all duration-300 ease-out hover:z-20 hover:opacity-100 hover:scale-125 hover:-translate-y-2 hover:rotate-6 hover:brightness-125 hover:[animation:logo-glow_1s_ease-in-out_infinite]"
            >
              <img src={`/logos/${src}`} alt={agentName(src)} className="h-7 w-auto drop-shadow-lg" loading="lazy" />
              <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-border bg-surface-2 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                {agentName(src)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}