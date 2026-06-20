---
marp: true
theme: default
paginate: true
auto-scaling: true
autoAdvance: 20000
backgroundColor: #0f172a
color: #e2e8f0
style: |
  section {
    font-family: 'Inter', 'Segoe UI', sans-serif;
  }
  h1, h2, h3 {
    color: #818cf8;
  }
  a {
    color: #6366f1;
  }
  code {
    background: #1e293b;
    padding: 2px 6px;
    border-radius: 4px;
  }
  footer {
    color: #64748b;
  }
---

# NeuraFlow AI
### A Modern AI Services Website

**myatlynn**
June 2026

<!-- _class: lead -->

---

# The Problem

AI services websites often suffer from:

- **Cluttered layouts** that overwhelm visitors
- **Inconsistent branding** across pages
- **Poor mobile experience** — most traffic is mobile
- **No clear call-to-action** — users bounce
- **Slow, outdated tech** stacks

Good UX builds trust. Trust drives conversions.

---

# The Solution — NeuraFlow AI

A clean, dark-themed 4-page static site:

| Page | Purpose |
|------|---------|
| **Home** | Hero, features, testimonials |
| **About** | Mission, timeline, team |
| **Services** | Offerings, pricing, FAQ |
| **Contact** | Form with validation |

- Consistent navbar & footer across all pages
- Mobile-first responsive design
- Scroll-to-top, smooth scroll, active nav highlighting

---

# Technical Stack

| Layer | Tool |
|-------|------|
| Markup | **HTML5** semantic elements |
| Styling | **Tailwind CSS** (CDN) |
| Interactivity | **jQuery** (CDN) |
| AI Assistance | **Claude Code** with MCP, Agents, Skills |

- No build step — zero-config static site
- Shared `main.js` and `main.css` for consistency
- Conventional commits (`feat:`, `docs:`)

---

# Claude Code Workflow

How MCP + Agent + Skill collaborated:

1. **MCP** — File system access for reading/writing all 4 HTML files in parallel
2. **Agent** — Spawned sub-agents to audit consistency across pages (nav, footer, paths, classes)
3. **Skill** — Invoked design-sync for component alignment
4. **Main loop** — Orchestrated: read → identify issues → rewrite → commit

Result: 6 files changed, 780 insertions, 817 deletions — one clean commit.

---

# Demo & Results

### What was built:
- 4-page static site with shared CSS/JS
- Mobile hamburger menu, scroll-to-top, active nav
- Contact form with jQuery validation
- Pricing toggle, FAQ accordion on services page

### GitHub:
**github.com/myatlynn/ai-services-website**

### Try it:
Open `index.html` in any browser — no server needed.

<!-- _class: lead -->
