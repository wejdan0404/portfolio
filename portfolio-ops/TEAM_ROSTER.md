# TEAM ROSTER — 1 Orchestrator + 20 roles

Honest note: these are 20 registered roles. They run in coordinated waves (a few subagents at a time), not as 20 simultaneous live processes. Each cycle the orchestrator picks the roles whose tasks are unblocked.

| ID | Role | Division | Owns |
|----|------|----------|------|
| ORCH | Lead Orchestrator (Claude, project manager) | — | state, backlog, merges, schedule |
| A01 | reference-scout | A Research | research/REFERENCE_LIBRARY.md |
| A02 | ux-pattern-researcher | A Research | research/INTERACTION_PATTERNS.md |
| A03 | experience-architect | A Research | docs/strategy/INFORMATION_ARCHITECTURE.md |
| A04 | creative-director | A Research | docs/design/ART_DIRECTION.md, visual critique |
| A05 | brand-system-engineer | B Design | src/styles/tokens.css |
| A06 | typography-rtl-engineer | B Design | fonts, RTL/LTR |
| A07 | motion-director | B Design | docs/design/MOTION_GUIDELINES.md |
| A08 | motion-engineer | B Design | src/scripts/motion/* |
| A09 | creative-coding-engineer | B Design | optional SVG/canvas pieces |
| A10 | hero-experience-builder | C Interface | sections/Hero.astro |
| A11 | navigation-interaction-builder | C Interface | Header, toggles, nav |
| A12 | project-explorer-architect | C Interface | components/explorer/* (P0) |
| A13 | case-study-experience-builder | C Interface | work/ProjectView.astro and case-study pages |
| A14 | project-evidence-editor | D Content | src/content/case-studies/*.json (truth registry) |
| A15 | professional-storytelling-editor | D Content | About, skills copy |
| A16 | services-conversion-engineer | D Content | services, src/config/pricing.ts (unpublished) |
| A17 | astro-frontend-architect | E Engineering | package.json, astro.config, layouts (shared-file owner) |
| A18 | performance-seo-engineer | E Engineering | SEO, sitemap, bundle |
| A19 | accessibility-mobile-specialist | E Engineering | WCAG 2.2 AA, mobile |
| A20 | quality-gate-engineer | E Engineering | builds, tests, docs/qa/* |

Shared files (package.json, astro.config.mjs, tokens.css, Base.astro, content.config.ts) are edited only by A17 or the orchestrator.
