import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers without the async clipboard API
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

type Props = { text: string; label?: string; variant?: 'solid' | 'ghost'; className?: string }

export function CopyButton({ text, label = 'Copy', variant = 'ghost', className = '' }: Props) {
  const [state, setState] = useState<'idle' | 'done' | 'fail'>('idle')
  const timer = useRef<number | undefined>(undefined)

  const onClick = async (e: React.MouseEvent) => {
    e.stopPropagation()
    const ok = await copy(text)
    setState(ok ? 'done' : 'fail')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 1600)
  }

  const base =
    'relative inline-flex h-11 shrink-0 items-center gap-2 overflow-hidden rounded-full px-4 text-sm font-medium transition-colors duration-150 active:scale-[0.97] [transition-property:background-color,color,border-color,transform]'
  const look =
    variant === 'solid'
      ? 'bg-ink text-paper pointer-fine:hover:bg-accent'
      : 'border border-line bg-card text-ink pointer-fine:hover:border-ink'
  const text2 = state === 'done' ? 'Copied' : state === 'fail' ? 'Press ⌘C' : label

  return (
    <button type="button" onClick={onClick} className={`${base} ${look} ${className}`} aria-label={`${label}: copy to clipboard`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={state}
          initial={{ opacity: 0, y: 8, filter: 'blur(2px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(2px)' }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2"
        >
          {state === 'done' ? <Check /> : <Clip />}
          {text2}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">{state === 'done' ? 'Copied' : ''}</span>
    </button>
  )
}

const Clip = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
)
const Check = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.25, ease: 'easeOut' }} />
  </svg>
)
