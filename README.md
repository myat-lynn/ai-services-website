# NeuraFlow AI — Services Website

A modern, responsive 4-page static website for an AI services company. Built with HTML5, Tailwind CSS (CDN), and jQuery (CDN) — no build step required.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, features, testimonials |
| About | `about.html` | Mission, timeline, team, values |
| Services | `services.html` | Service offerings, pricing, FAQ |
| Contact | `contact.html` | Contact form with validation |

## Tech Stack

- **HTML5** — semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- **Tailwind CSS** via CDN — utility-first styling, dark mode theme
- **jQuery** via CDN — DOM manipulation, form validation, animations
- **Claude Code** — AI-assisted development with MCP, Agents, and Skills

## Project Structure

```
ai-services-website/
├── index.html
├── about.html
├── services.html
├── contact.html
├── assets/
│   ├── css/
│   │   └── main.css          # Custom scrollbar, selection, scroll-to-top
│   └── js/
│       └── main.js           # Shared jQuery: nav, mobile menu, scroll
├── screenshots/
│   ├── home-page.png
│   ├── about-page.png
│   ├── services-page.png
│   ├── contact-page.png
│   ├── mcp-evidence.png
│   ├── skill-evidence.png
│   ├── agent-evidence.png
│   ├── git-commit-history.png
│   └── pull-request-evidence.png
├── slides/
│   └── presentation.md       # Marp PechaKucha slides
├── docs/
│   └── slides/
│       └── ai-services-website-presentation.md
├── .claude/
│   ├── settings.json
│   ├── skills/
│   │   └── tailwind-components.md
│   └── workflows/
└── README.md
```

## Features

- Fixed navbar with scroll shadow effect
- Mobile hamburger menu (jQuery toggle)
- Active nav link highlighting via jQuery
- Scroll-to-top button (appears after 300px)
- Smooth scroll for anchor links
- Contact form with client-side validation
- Pricing monthly/annual toggle
- FAQ accordion
- Custom scrollbar and text selection styling

## Screenshots

### Home Page

![Home Page](screenshots/home-page.png)

### About Page

![About Page](screenshots/about-page.png)

### Services Page

![Services Page](screenshots/services-page.png)

### Contact Page

![Contact Page](screenshots/contact-page.png)

## AI-Assisted Development Evidence

### MCP (Model Context Protocol)

![MCP Evidence](screenshots/mcp-evidence.png)

Claude Code used MCP for file system access — reading and writing all 4 HTML files in parallel during the consistency rewrite.

### Skills

![Skill Evidence](screenshots/skill-evidence.png)

The `tailwind-components` skill was used for generating consistent Tailwind CSS patterns across pages.

### Agents

![Agent Evidence](screenshots/agent-evidence.png)

Sub-agents were spawned to audit cross-page consistency (navbar, footer, paths, classes, copyright years).

### Git Commit History

![Git Commit History](screenshots/git-commit-history.png)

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

### Pull Request Evidence

![Pull Request Evidence](screenshots/pull-request-evidence.png)

<!-- Add PR screenshot here when a pull request is created -->

## Getting Started

1. Clone the repository
2. Open `index.html` in any browser
3. No server, no build step — it just works

## License

MIT
