# AGENTS.md

Notes for AI agents (Claude Code and others) working in this repo. See [README.md](README.md) for the project overview.

## Agent skills

### Issue tracker

Local markdown tracker — issues and specs live under `.scratch/` in this folder, not on GitHub, even though this repo's git remote points at `Kansank/ShortLinkWeb` (shared with sibling projects). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), unchanged from the skills' defaults. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout: `CONTEXT.md` + `docs/adr/` at this project's root (not yet created — written lazily by `/domain-modeling` when terms/decisions are actually resolved). See `docs/agents/domain.md`.
