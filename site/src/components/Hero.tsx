import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { CopyButton } from './CopyButton'
import { prompts, claudeFull } from '../content'

const words = ['One', 'set', 'of', 'rules.', 'Every', 'agent.']

function useTyped(text: string, off: boolean) {
  const [n, setN] = useState(off ? text.length : 0)
  useEffect(() => {
    if (off) return
    let i = 0
    const start = window.setTimeout(function tick() {
      i += 1
      setN(i)
      if (i < text.length) window.setTimeout(tick, 18 + Math.random() * 22)
    }, 900)
    return () => window.clearTimeout(start)
  }, [text, off])
  return off ? text : text.slice(0, n)
}

export function Hero() {
  const reduce = useReducedMotion() ?? false
  const quick = prompts[0].text
  const typed = useTyped(quick, reduce)
  const mx = useMotionValue(-999)
  const my = useMotionValue(-999)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, color-mix(in oklab, var(--accent) 14%, transparent), transparent 70%)`

  return (
    <section
      className="relative overflow-hidden border-b border-line"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - r.left)
        my.set(e.clientY - r.top)
      }}
    >
      <div className="dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} aria-hidden />

      <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-muted"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Claude Code · Claude chat · Claude Duet
        </motion.p>

        <h1 className="font-serif text-[clamp(2.9rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className={`mr-[0.22em] inline-block ${i >= 4 ? 'italic text-accent-text' : ''}`}
              initial={{ opacity: 0, y: '0.4em', filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg text-muted text-pretty"
        >
          Standing rules for AI agents: plan first, small commits, short output, no gaps. Copy a prompt, paste it, done.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl overflow-hidden rounded-2xl border border-line bg-card shadow-[0_1px_0_var(--line),0_20px_40px_-24px_rgb(0_0_0/0.25)]"
        >
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="ml-3 font-mono text-xs text-muted">paste into any agent</span>
          </div>
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-h-[3em] font-mono text-sm leading-relaxed sm:min-h-0">
              <span className="text-accent-text">›</span> {typed}
              <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-ink motion-safe:animate-pulse" aria-hidden />
            </p>
            <CopyButton text={quick} variant="solid" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          <CopyButton text={claudeFull} label="Copy full CLAUDE.md" />
          <a href="#prompts" className="inline-flex h-11 items-center rounded-full px-4 text-sm text-muted transition-[color,transform] duration-150 ease-out active:scale-[0.97] pointer-fine:hover:text-ink">
            All prompts ↓
          </a>
        </motion.div>
      </div>
    </section>
  )
}
