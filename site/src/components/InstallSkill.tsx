import { skillPrompt } from '../content'
import { CopyButton } from './CopyButton'
import { Reveal } from './Reveal'

export function InstallSkill() {
  return (
    <section id="install" className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">04 · Install as a skill</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Copy the prompt. Paste it into Claude Code.</h2>
        <p className="mt-2 text-muted">Claude saves the skill and runs it. It sets up your rules in one pass.</p>
      </Reveal>
      <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-2xl border border-line bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-line py-2 pr-2 pl-5">
          <span className="font-mono text-xs text-muted">skill: claudesetup</span>
          <CopyButton text={skillPrompt} label="Copy install prompt" variant="solid" />
        </div>
        <p className="p-5 font-mono text-[0.85rem] leading-relaxed text-ink/90">{skillPrompt}</p>
      </Reveal>
    </section>
  )
}