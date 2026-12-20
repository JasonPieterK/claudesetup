// All text comes from the repo's markdown files at build time.
import claudeMdRaw from '../../CLAUDE.md?raw'
import chatMdRaw from '../../chat.md?raw'
import installMdRaw from '../../install.md?raw'

// Normalize CRLF so the line-based regexes match on Windows checkouts.
const lf = (s: string) => s.replace(/\r\n/g, '\n')
const claudeMd = lf(claudeMdRaw)
const chatMd = lf(chatMdRaw)
const installMd = lf(installMdRaw)

export const REPO_URL = 'https://github.com/JasonPieterK/claudesetup'

export type Section = { id: string; title: string; body: string; full: string }

const slug = (s: string) =>
  s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const firstFence = (s: string) => s.match(/```[a-z]*\n([\s\S]*?)```/)?.[1].trimEnd() ?? ''

function splitBy(md: string, marker: '#' | '##') {
  const re = new RegExp(`^${marker} (.+)$`, 'gm')
  const heads = [...md.matchAll(re)]
  return heads.map((h, i) => {
    const end = i + 1 < heads.length ? heads[i + 1].index : md.length
    const full = md.slice(h.index, end).trim()
    const title = h[1].trim()
    return { id: slug(title), title, body: full.slice(h[0].length).trim(), full }
  })
}

export const rulesTitle = claudeMd.match(/^# (.+)$/m)?.[1] ?? 'Standing rules'
export const rules: Section[] = splitBy(claudeMd, '##')
export const claudeFull = claudeMd.trim()

const chat = splitBy(chatMd, '#')
const intro = (body: string) => body.split('```')[0].trim()

export type Prompt = { id: string; label: string; where: string; text: string; lang?: string }

const chatSec = chat.find((s) => s.title === 'Claude chat')
const duetSec = chat.find((s) => s.title === 'Claude Duet')

export const prompts: Prompt[] = [
  {
    id: 'quick',
    label: 'Any agent · one line',
    where: 'Paste in any coding agent. It reads the repo and installs the rules.',
    text: `Set up my standing rules from ${REPO_URL}. Follow its README.`,
  },
  {
    id: 'code',
    label: 'Claude Code',
    where: 'Full CLAUDE.md. Put it in ~/.claude/CLAUDE.md.',
    text: claudeFull,
    lang: 'md',
  },
  {
    id: 'chat',
    label: 'Claude chat',
    where: chatSec ? intro(chatSec.body) : '',
    text: chatSec ? firstFence(chatSec.body) : '',
  },
  {
    id: 'duet',
    label: 'Claude Duet',
    where: duetSec ? intro(duetSec.body) : '',
    text: duetSec ? firstFence(duetSec.body) : '',
  },
]

export const installTitle = installMd.match(/^# (.+)$/m)?.[1] ?? 'Install skills'
export const installIntro = installMd.split('```')[0].replace(/^# .+$/m, '').trim()
export const installCmd = firstFence(installMd)
export const installNotes = installMd.split(/^# Notes$/m)[1]?.trim() ?? ''

export const skillPrompt = 'Install the claudesetup skill: save https://raw.githubusercontent.com/JasonPieterK/claudesetup/main/skills/claudesetup/SKILL.md to ~/.claude/skills/claudesetup/SKILL.md, then follow it to set up my standing rules.'
