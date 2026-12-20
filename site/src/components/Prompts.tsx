import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { prompts } from '../content'
import { CopyButton } from './CopyButton'
import { Reveal } from './Reveal'

export function Prompts() {
  const [active, setActive] = useState(prompts[1].id)
  const p = prompts.find((x) => x.id === active) ?? prompts[0]

  return (
    <section id="prompts" className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">01 · Prompts</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Pick your agent. Copy. Paste.</h2>
      </Reveal>

      <Reveal delay={0.08} className="mt-10">
        <div role="tablist" aria-label="Prompts" className="flex gap-1 overflow-x-auto rounded-full border border-line bg-card p-1 [scrollbar-width:none]">
          {prompts.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === active}
              aria-controls="prompt-panel"
              onClick={() => setActive(x.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 min-h-11 ${x.id === active ? 'text-paper' : 'text-muted pointer-fine:hover:text-ink'}`}
            >
              {x.id === active && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }} />
              )}
              <span className="relative">{x.label}</span>
            </button>
          ))}
        </div>

        <div id="prompt-panel" role="tabpanel" className="mt-4 overflow-hidden rounded-2xl border border-line bg-card">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-col gap-3 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{p.label}</h3>
                  <p className="mt-1 text-sm text-muted">{p.where}</p>
                </div>
                <CopyButton text={p.text} label="Copy prompt" variant="solid" />
              </div>
              <div className="relative">
                <pre className="max-h-[26rem] overflow-auto p-5 font-mono text-[0.8rem] leading-relaxed whitespace-pre-wrap text-ink/90">{p.text}</pre>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-card to-transparent" aria-hidden />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}
