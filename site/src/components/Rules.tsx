import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { claudeFull, rules, rulesTitle } from '../content'
import { CopyButton } from './CopyButton'
import { Reveal } from './Reveal'

export function Rules() {
  const [open, setOpen] = useState<Set<string>>(() => new Set([rules[0]?.id]))
  const allOpen = open.size === rules.length
  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  return (
    <section id="rules" className="border-y border-line bg-card/50">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">02 · Rules</p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{rulesTitle.split('.')[0]}</h2>
            <p className="mt-2 text-muted">{rules.length} sections from CLAUDE.md. Copy one, or all.</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setOpen(allOpen ? new Set() : new Set(rules.map((r) => r.id)))}
              className="h-11 rounded-full px-4 text-sm text-muted transition-[color,transform] duration-150 ease-out active:scale-[0.97] pointer-fine:hover:text-ink"
            >
              {allOpen ? 'Collapse all' : 'Expand all'}
            </button>
            <CopyButton text={claudeFull} label="Copy all" variant="solid" />
          </div>
        </Reveal>

        <ol className="mt-10 space-y-3">
          {rules.map((r, i) => {
            const isOpen = open.has(r.id)
            return (
              <Reveal key={r.id} delay={Math.min(i, 6) * 0.03}>
                <li id={r.id} className="rounded-2xl border border-line bg-card transition-colors duration-200 pointer-fine:hover:border-muted/50">
                  <div className="flex items-center gap-3 p-2 pl-4 sm:gap-4 sm:pl-5">
                    <button
                      type="button"
                      onClick={() => toggle(r.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${r.id}-body`}
                      className="flex min-h-11 min-w-0 flex-1 items-center gap-3 py-2 text-left sm:gap-4"
                    >
                      <span className="font-mono text-xs text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      <span className="truncate font-medium sm:text-lg">{r.title}</span>
                      <motion.svg
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ type: 'spring', bounce: 0.3, duration: 0.35 }}
                        className="ml-auto shrink-0 text-muted"
                        width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden
                      >
                        <path d="M12 5v14M5 12h14" />
                      </motion.svg>
                    </button>
                    <CopyButton text={r.full} label="Copy" />
                  </div>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${r.id}-body`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="md border-t border-line px-5 py-5 sm:px-6">
                          <Markdown remarkPlugins={[remarkGfm]}>{r.body}</Markdown>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
