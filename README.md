<h1 align="center"><img src="https://unpkg.com/@phosphor-icons/core@2/regular/compass.svg" width="36" alt="" valign="middle"> claudesetup</h1>

<p align="center"><strong>One set of standing rules for every AI agent.</strong><br>Claude Code, Claude chat and Claude Duet, from one repo.</p>

<p align="center">
  <a href="LICENSE"><img src="https://shieldcn.dev/badge/license-MIT-7c3aed.svg" alt="License: MIT"></a>
  <a href="https://jasonclaudesetup.vercel.app"><img src="https://shieldcn.dev/badge/site-live-ff7a45.svg" alt="Site"></a>
  <a href="https://github.com/JasonPieterK/claudesetup"><img src="https://shieldcn.dev/github/stars/JasonPieterK/claudesetup.svg" alt="GitHub stars"></a>
</p>

<p align="center"><a href="https://jasonclaudesetup.vercel.app"><img src="https://unpkg.com/@phosphor-icons/core@2/regular/globe.svg" width="16" alt="" valign="middle"> jasonclaudesetup.vercel.app</a> · one tap to copy</p>

---

## <img src="https://unpkg.com/@phosphor-icons/core@2/regular/archive-box.svg" width="22" alt="" valign="middle"> What is inside

| File | | What it does |
| --- | :---: | --- |
| [`CLAUDE.md`](CLAUDE.md) | <img src="https://unpkg.com/@phosphor-icons/core@2/regular/scroll.svg" width="20" alt=""> | Full rules for Claude Code. Goes in `~/.claude/CLAUDE.md`. |
| [`settings.json`](settings.json) | <img src="https://unpkg.com/@phosphor-icons/core@2/regular/gear.svg" width="20" alt=""> | Settings to merge into `~/.claude/settings.json`. |
| [`chat.md`](chat.md) | <img src="https://unpkg.com/@phosphor-icons/core@2/regular/chat-circle.svg" width="20" alt=""> | Text for Claude chat and Claude Duet instructions. |
| [`install.md`](install.md) | <img src="https://unpkg.com/@phosphor-icons/core@2/regular/puzzle-piece.svg" width="20" alt=""> | Commands to install the skills these rules use. |
| [`site/`](site) | <img src="https://unpkg.com/@phosphor-icons/core@2/regular/palette.svg" width="20" alt=""> | Source of the website (React, Vite, Tailwind). |

## <img src="https://unpkg.com/@phosphor-icons/core@2/regular/rocket-launch.svg" width="22" alt="" valign="middle"> Quick start

Paste this into any coding agent:

```text
Set up my standing rules from https://github.com/JasonPieterK/claudesetup. Follow its README.
```

Or do it by hand:

1. <img src="https://unpkg.com/@phosphor-icons/core@2/regular/download-simple.svg" width="16" alt="" valign="middle"> Copy `CLAUDE.md` to `~/.claude/CLAUDE.md`. Back up the old file first.
2. <img src="https://unpkg.com/@phosphor-icons/core@2/regular/git-merge.svg" width="16" alt="" valign="middle"> Merge `settings.json` into `~/.claude/settings.json`. Keep valid JSON.
3. <img src="https://unpkg.com/@phosphor-icons/core@2/regular/puzzle-piece.svg" width="16" alt="" valign="middle"> Run the commands in [`install.md`](install.md) if you want the skills.
4. <img src="https://unpkg.com/@phosphor-icons/core@2/regular/rocket-launch.svg" width="16" alt="" valign="middle"> Restart Claude Code, or run `/reload-plugins`.

## <img src="https://unpkg.com/@phosphor-icons/core@2/regular/wrench.svg" width="22" alt="" valign="middle"> Develop the site

```bash
cd site
npm ci
npm run dev      # local preview
npm run build    # production build into site/dist
```

The site reads `CLAUDE.md`, `chat.md` and `install.md` at build time. Edit those files and the site follows.

## <img src="https://unpkg.com/@phosphor-icons/core@2/regular/hand-heart.svg" width="22" alt="" valign="middle"> Contributing

Open an issue or a pull request. Keep rules short, clear and free of personal data.

## <img src="https://unpkg.com/@phosphor-icons/core@2/regular/certificate.svg" width="22" alt="" valign="middle"> License

[MIT](LICENSE). Use, copy, change and share freely.
