# Claude Code environment

This project has the following skills/plugins installed under `.claude/`.

## Skills (`.claude/skills/`)

- **stop-slop** — removes AI writing tells from prose (throat-clearing openers,
  em dashes, formulaic structures) so drafts read naturally.
  Source: https://github.com/hardikpandya/stop-slop
- **ui-ux-pro-max** — design-intelligence database (styles, palettes, font
  pairings, charts, UX guidelines) for producing professional-grade UI/UX.
  Source: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- **task-observer** ("One Skill to Rule Them All") — watches work sessions,
  logs friction/corrections/patterns, and turns them into skill
  improvements over time.
  Source: https://github.com/rebelytics/one-skill-to-rule-them-all
- **find-skills** — searches the open agent-skills ecosystem (`npx skills`)
  for an existing skill before building something from scratch, and can
  install it.
  Source: https://github.com/vercel-labs/skills

## Plugins (`.claude/settings.json`)

- **claude-mem** — persistent memory across sessions (captures session
  activity, compresses it, and re-injects relevant context into future
  sessions). Registered via `extraKnownMarketplaces` /
  `enabledPlugins` in `.claude/settings.json`; it installs automatically
  once this project folder is trusted (Claude Code will prompt on next
  start). If it doesn't prompt, run manually:
  `/plugin marketplace add thedotmack/claude-mem` then
  `/plugin install claude-mem@thedotmack`.
  Source: https://github.com/thedotmack/claude-mem

## Task Observer activation

At the start of any task-oriented session — any interaction where you will
use tools and produce deliverables — invoke the task-observer skill before
beginning work. This ensures skill improvement opportunities are captured
throughout the session.

When loading any skill, check the observation log for OPEN observations
tagged to that skill. Apply their insights to the current work, even if
the skill file hasn't been updated yet. This enables immediate application
of observations before they're permanently integrated during the weekly
review.
