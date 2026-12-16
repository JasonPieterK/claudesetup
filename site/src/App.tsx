import { MotionConfig, motion, useScroll, useSpring } from 'motion/react'
import { REPO_URL } from './content'
import { Hero } from './components/Hero'
import { Prompts } from './components/Prompts'
import { Rules } from './components/Rules'
import { Skills } from './components/Skills'

const links = [
  ['Prompts', '#prompts'],
  ['Rules', '#rules'],
  ['Skills', '#skills'],
] as const

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  return (
    <MotionConfig reducedMotion="user">
      <a href="#prompts" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to prompts
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-5xl items-center gap-1 px-5">
          <a href="#" className="mr-auto font-mono text-sm font-semibold">
            claude<span className="text-accent">.md</span>
          </a>
          {links.map(([l, h]) => (
            <a key={h} href={h} className="hidden rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink sm:inline-block">
              {l}
            </a>
          ))}
          <a href={REPO_URL} className="rounded-full border border-line px-3 py-1.5 text-sm transition-colors hover:border-ink">
            GitHub
          </a>
        </nav>
        <motion.div className="h-px origin-left bg-accent" style={{ scaleX: progress }} aria-hidden />
      </header>
      <main>
        <Hero />
        <Prompts />
        <Rules />
        <Skills />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-10 text-sm text-muted sm:flex-row sm:justify-between">
          <span>Built from the repo's markdown on every push to main.</span>
          <a href={REPO_URL} className="hover:text-ink">jasonpieterk2/claude.md</a>
        </div>
      </footer>
    </MotionConfig>
  )
}
