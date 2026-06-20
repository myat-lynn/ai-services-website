# NeuraFlow AI — Presentation Documentation

Companion documentation for the Marp PechaKucha slides (`slides/presentation.md`).

---

## Slide References

### Slide 1: Project Title

**Title:** NeuraFlow AI — A Modern AI Services Website
**Author:** myatlynn
**Date:** June 2026

---

### Slide 2: Problem

AI services websites often fail due to:
- Cluttered layouts that overwhelm visitors
- Inconsistent branding across pages
- Poor mobile experience
- No clear call-to-action
- Slow, outdated tech stacks

---

### Slide 3: Solution

NeuraFlow AI delivers a clean, dark-themed 4-page static site.

#### Home Page

![Home Page](../../screenshots/home-page.png)

#### About Page

![About Page](../../screenshots/about-page.png)

#### Services Page

![Services Page](../../screenshots/services-page.png)

#### Contact Page

![Contact Page](../../screenshots/contact-page.png)

---

### Slide 4: Technical Stack

| Layer | Tool |
|-------|------|
| Markup | HTML5 semantic elements |
| Styling | Tailwind CSS (CDN) |
| Interactivity | jQuery (CDN) |
| AI Assistance | Claude Code with MCP, Agents, Skills |

---

### Slide 5: Claude Code Workflow

How MCP + Agent + Skill worked together during development.

#### MCP Evidence

![MCP Evidence](../../screenshots/mcp-evidence.png)

Claude Code used MCP for file system operations — parallel reads and writes across all 4 HTML files during the consistency normalization pass.

#### Skill Evidence

![Skill Evidence](../../screenshots/skill-evidence.png)

The `tailwind-components` skill provided reusable Tailwind CSS patterns for consistent styling.

#### Agent Evidence

![Agent Evidence](../../screenshots/agent-evidence.png)

Sub-agents audited cross-page consistency: navbar structure, footer layout, link paths, body classes, copyright years.

---

### Slide 6: Demo & Results

#### Git Commit History

![Git Commit History](../../screenshots/git-commit-history.png)

```
eb2559c docs: add Marp PechaKucha slides
3e93722 feat: add shared JS, mobile nav, scroll-to-top
e155859 feat: add contact.html with jQuery form validation
65d8d63 feat: add services.html with pricing toggle
45f5ac5 feat: add about.html
cbf8c0f feat: add index.html — hero and features
155310e docs: add tailwind-components skill
e2ba93d chore: add Claude agent and settings
dfc8fcc chore: add MCP configuration
5a872d0 Initial commit
```

#### Pull Request Evidence

![Pull Request Evidence](../../screenshots/pull-request-evidence.png)

<!-- Add PR screenshot here when a pull request is created -->

#### Results

- 4-page static site with shared CSS/JS
- Mobile hamburger menu, scroll-to-top, active nav highlighting
- Contact form with jQuery validation
- Pricing toggle and FAQ accordion on services page
- One clean commit: 6 files changed, 780 insertions, 817 deletions

**GitHub:** [github.com/myatlynn/ai-services-website](https://github.com/myatlynn/ai-services-website)
