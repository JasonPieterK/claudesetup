# Standing Claude rules

AGENT: user pasted this repo link. Do this, then stop.

1. Back up ~/.claude/CLAUDE.md to CLAUDE.md.bak-<date> if it exists.
2. Copy CLAUDE.md from this repo to ~/.claude/CLAUDE.md. Replace any older copy of these rules. Keep other content.
3. Merge settings.json from this repo into ~/.claude/settings.json. Keep existing keys. Keep valid JSON.
4. Do not install skills unless the user asks. Commands are in install.md.
5. Do not read or touch .env files, keys or secrets.
6. Report with the output template from CLAUDE.md.

Files: CLAUDE.md (rules), settings.json (plan mode), install.md (skills), chat.md (claude.ai chat and Duet text).
Site: https://jasonpieterk2.github.io/claude.md/ (built from these files by site/ and .github/workflows/pages.yml).
