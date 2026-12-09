# Install skills for Claude Code

Run in a terminal. Then restart Claude Code (or /reload-plugins).

```sh
# Plugins (marketplace + plugin names checked against each repo)
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman
claude plugin marketplace add DietrichGebert/ponytail && claude plugin install ponytail@ponytail
claude plugin install superpowers@claude-plugins-official
claude plugin marketplace add kaankiziltug/logo-design-skill && claude plugin install logo-design@logo-design-skill
claude plugin marketplace add emilkowalski/skills && claude plugin install emil@emilkowalski
claude plugin marketplace add miqdadbadjuber/anti-slop && claude plugin install antislop@anti-slop
claude plugin marketplace add pbakaus/impeccable && claude plugin install impeccable@impeccable
claude plugin marketplace add heydamir/unslop && claude plugin install unslop@heydamir
claude plugin marketplace add software-mansion-labs/goldie && claude plugin install goldie@goldie
claude plugin marketplace add cth9191/animate && claude plugin install animate@animate
claude plugin marketplace add seranking/seo-skills && claude plugin install seo-skills@seranking
claude plugin marketplace add coreyhaines31/marketingskills && claude plugin install marketing-skills@marketingskills

# Skills CLI, global
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit --global
npx skills add danyuchn/asd-ste100-skill -g
npx skills add Leonxlnx/taste-skill -g

# Git clone
mkdir -p ~/.claude/skills ~/refs
git clone https://github.com/JasonPieterK/SessionHandoffSkill.git /tmp/sessionhandoff && cp -R /tmp/sessionhandoff/.claude/skills/SessionHandoff ~/.claude/skills/
git clone https://github.com/adamlyttleapps/claude-skill-app-onboarding-questionnaire.git ~/.claude/skills/app-onboarding-questionnaire
git clone https://github.com/AgriciDaniel/jev-seo.git ~/.claude/skills/jev-seo && pip install -r ~/.claude/skills/jev-seo/requirements.txt
git clone https://github.com/General-Legal/legal-templates.git ~/refs/legal-templates

# Tools some skills need
uv tool install graphifyy && graphify install      # graphify (Python 3.10+)
npm i -g goldie                                     # goldie CLI (Node 20+, ffmpeg; iOS needs macOS + Xcode)
npm i -g playwright && npx playwright install chromium   # animate, unslop (animate also needs ffmpeg)
```

Then restart Claude Code (or /reload-plugins). Run /impeccable init once per project.

# Notes
Claude chat and Claude Duet can't install from GitHub. Chat takes uploaded skill folders (zip) or plugins under Customize; caveman and SE Ranking document that route. Duet uses its own built-in skills, so only the rules carry over.
General Legal is a template library, not a skill. Templates are CC0; any doc still needs your or a lawyer's review.
Paid or account-bound: jev-seo (TypeSafe key, about 1 cent a site), SE Ranking (account, API credits, OAuth on first /mcp).
Overlaps, resolved in the table: antislop / unslop / Impeccable all de-slop UI; caveman / Ponytail / ASD-STE100 all cut text (caveman = replies, Ponytail = code, ASD-STE100 = docs and prompts).
Ponytail ends replies with a skipped/not-checked list and Superpowers pauses for design approval. Your autonomy and output rules override both.
Onboarding repo README has a typo in its clone URL (questoinnaire). Use the correct spelling above.
Goldie's README installs from kacperkapusciak/goldie; your link software-mansion-labs/goldie has the same plugin.
Taste: only tasteskill.dev; repo is Leonxlnx/taste-skill, skill name design-taste-frontend, needs Node 22+ and Chrome.
