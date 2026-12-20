import Markdown from 'react-markdown'
import { installCmd, installIntro, installNotes, installTitle } from '../content'
import { CopyButton } from './CopyButton'
import { Reveal } from './Reveal'

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">03 · Skills</p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl">{installTitle}</h2>
        <p className="mt-2 text-muted">{installIntro}</p>
      </Reveal>
      <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-2xl border border-line bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-line py-2 pr-2 pl-5">
          <span className="font-mono text-xs text-muted">terminal</span>
          <CopyButton text={installCmd} label="Copy commands" variant="solid" />
        </div>
        <pre className="max-h-[30rem] overflow-auto p-5 font-mono text-[0.78rem] leading-relaxed text-ink/90">{installCmd}</pre>
      </Reveal>
      {installNotes && (
        <Reveal delay={0.1} className="mt-6">
          <details className="group rounded-2xl border border-line bg-card">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-medium">
              Notes
              <span className="text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <div className="md border-t border-line px-5 py-5">
              <Markdown>{installNotes.split('\n').join('\n\n')}</Markdown>
            </div>
          </details>
        </Reveal>
      )}
    </section>
  )
}
