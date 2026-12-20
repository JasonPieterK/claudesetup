# 🧭 claudesetup

**One set of standing rules for every AI agent.** Claude Code, Claude chat and Claude Duet, from one repo.

[![License: MIT](https://img.shields.io/badge/license-MIT-7c3aed.svg)](LICENSE)
[![Site](https://img.shields.io/badge/site-live-ff7a45.svg)](https://jasonpieterk.github.io/claudesetup/)
[![Pages](https://img.shields.io/github/actions/workflow/status/JasonPieterK/claudesetup/pages.yml?label=pages&color=22c55e)](https://github.com/JasonPieterK/claudesetup/actions/workflows/pages.yml)

🌐 **Site:** https://jasonpieterk.github.io/claudesetup/ · one tap to copy

---

## 📦 What is inside

| File | Icon | What it does |
| --- | --- | --- |
| [`CLAUDE.md`](CLAUDE.md) | 📜 | Full rules for Claude Code. Goes in `~/.claude/CLAUDE.md`. |
| [`settings.json`](settings.json) | ⚙️ | Settings to merge into `~/.claude/settings.json`. |
| [`chat.md`](chat.md) | 💬 | Text for Claude chat and Claude Duet instructions. |
| [`install.md`](install.md) | 🧩 | Commands to install the skills these rules use. |
| [`site/`](site) | 🎨 | Source of the website (React, Vite, Tailwind). |

## 🚀 Quick start

Paste this into any coding agent:

```text
Set up my standing rules from https://github.com/JasonPieterK/claudesetup. Follow its README.
```

Or do it by hand:

1. 📥 Copy `CLAUDE.md` to `~/.claude/CLAUDE.md`. Back up the old file first.
2. 🔀 Merge `settings.json` into `~/.claude/settings.json`. Keep valid JSON.
3. 🧩 Run the commands in [`install.md`](install.md) if you want the skills.
4. 🔁 Restart Claude Code, or run `/reload-plugins`.

## 🛠️ Develop the site

```bash
cd site
npm ci
npm run dev      # local preview
npm run build    # production build into site/dist
```

The site reads `CLAUDE.md`, `chat.md` and `install.md` at build time. Edit those files and the site follows. Every push to `main` deploys to GitHub Pages through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## 🤝 Contributing

Open an issue or a pull request. Keep rules short, clear and free of personal data.

## 📄 License

[MIT](LICENSE). Use, copy, change and share freely.
