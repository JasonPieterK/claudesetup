---
name: claudesetup
description: Install or update the standing rules (CLAUDE.md), settings and optional skills from the claudesetup repo. Use when the user asks to set up, install, update or sync their Claude standing rules, or pastes the claudesetup repo link.
---

# claudesetup

Source: https://github.com/JasonPieterK/claudesetup

Do this, then report. Stop after the report.

## Steps

1. Back up `~/.claude/CLAUDE.md` to `~/.claude/CLAUDE.md.bak-<YYYY-MM-DD>` if it exists.
2. Download `CLAUDE.md` from the repo (raw file on `main`) and write it to `~/.claude/CLAUDE.md`. Replace the older rules copy. Keep any other content the user added below it.
3. Download `settings.json` and merge it into `~/.claude/settings.json`. Keep existing keys. Keep the file valid JSON.
4. Install skills only when the user asks. Commands are in `install.md` in the repo. Show the commands first and wait for a yes.
5. Do not read, print or change `.env` files, keys, tokens or other secrets.
6. Report with the output template from the rules file.

## Rules

- Write Windows paths with the home folder expanded (`%USERPROFILE%` or `$env:USERPROFILE`), not a literal `~` when a shell does not expand it.
- If `settings.json` is invalid after the merge, restore the backup and stop.
- Never overwrite a file without the backup from step 1.