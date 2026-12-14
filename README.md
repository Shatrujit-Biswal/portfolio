# Shatrujit Biswal — Engineering Portfolio

A static portfolio showcasing my work across DevOps, site reliability engineering (SRE), and platform engineering. It presents hands-on projects in cloud infrastructure, automation, and observability, with links to the source repositories.

## Pages

| Page | Path | What it contains |
| --- | --- | --- |
| [Home](./index.html) | `/` | Introduction, About, featured projects, skills, a contact call to action, and a footer. The Experience timeline is in the markup but hidden by default, including its navigation link. |
| [Projects](./pages/projects.html) | `/pages/projects.html` | A dedicated project listing. It currently shows the same three projects as the homepage; each card links to GitHub rather than to an individual project page. |
| [Contact](./pages/contact.html) | `/pages/contact.html` | Links to LinkedIn, GitHub, and X. There is no contact form. |

## Featured work

| Project | Focus |
| --- | --- |
| [Cloud Resume Challenge — AWS](https://github.com/Shatrujit-Biswal/cloud-resume-challenge-aws) | Static resume delivery, a serverless visitor counter, Terraform-managed infrastructure, and separate deployment workflows. This is a separate project, not the backend for this portfolio. |
| [AWS Infrastructure Automation with Terraform](https://github.com/Shatrujit-Biswal/terraform-aws-infra) | EC2 provisioning, security groups, S3-backed Terraform state, and Bash-based web server setup. |
| [Monitoring Stack on AWS EC2](https://github.com/Shatrujit-Biswal/monitoring-stack) | Application and host metrics collected with Prometheus and visualized in Grafana. |

## Architecture

The site runs directly in the browser using semantic HTML, custom CSS, vanilla JavaScript ES modules, and static JSON. It has no framework, build step, package installation, application backend, or database. The browser renders the HTML first; JavaScript enhances it with interactive navigation, theme controls, project cards, and skill icons.

```mermaid
flowchart LR
    Host["Static host"] --> HTML["HTML pages<br/>Home, Projects, Contact"]
    HTML --> Browser["Browser renders pages<br/>with shared CSS"]
    Browser --> JS["JavaScript enhances the pages<br/>Theme, navigation, projects, skills"]
    JS -->|Fetches| JSON["Static JSON<br/>Projects and skills"]
    HTML --> Fallback["Fallback content<br/>Project links and skill names"]
```

| Location | Responsibility |
| --- | --- |
| [`index.html`](./index.html) and [`pages/`](./pages/) | Page structure, copy, navigation, templates, metadata, and HTML fallback content. |
| [`css/`](./css/) | Shared design tokens, theme palettes, layouts, and component styles. |
| [`js/`](./js/) | Browser-side behavior and rendering of JSON-backed content. |
| [`data/`](./data/) | Project and skill records fetched as static files. |
| [`assets/`](./assets/) | Self-hosted SVG skill icons and portrait images. |

### Theme and navigation

- [`theme-init.js`](./js/theme-init.js) reads a saved preference before CSS loads. [`themes.css`](./css/themes.css) follows the device color scheme when no manual choice is saved. [`theme.js`](./js/theme.js) updates the switch state, stores a manual choice under `portfolio-theme`, and synchronizes changes across same-origin tabs. Clear that key to return to automatic mode.
- [`navigation.js`](./js/navigation.js) handles homepage section highlighting, the scroll-aware sticky header, and the mobile menu below 1024px. The header returns on upward scroll and stays available while the menu is open or has keyboard focus. Escape closes the menu and returns focus to its button. Without JavaScript, the homepage links remain visible in the page flow on mobile.

### Data and fallback content

- [`featured-projects.js`](./js/featured-projects.js) is shared by Home and Projects. It fetches the project list, validates each record and its HTTPS GitHub repository URL, then clones the page’s card template. If loading or validation fails, the original HTML links remain.
- [`skills.js`](./js/skills.js) fetches the skills list and turns it into labeled tiles with local SVG icons. If loading or validation fails, the homepage keeps its text-only list. Each icon is decorative because the technology name is already visible.

### Styling and accessibility

- [`variables.css`](./css/variables.css) defines typography, spacing, radii, layout, and motion tokens. [`themes.css`](./css/themes.css) maps those shared layouts to warm ivory, teal, and coral in day mode and near-black, cream, and burnt orange in night mode.
- [`global.css`](./css/global.css) provides the reset, focus styles, layout helpers, and reduced-motion behavior. [`components.css`](./css/components.css) styles the content sections and responsive grids. [`header.css`](./css/header.css) and [`theme-switcher.css`](./css/theme-switcher.css) style the navigation and theme control.
- The layout uses a 1280px maximum container. Project cards go from one column to two at 768px and three at 1024px. The skills grid uses two, three, four, or six columns across its breakpoints. The named fonts are not bundled, so browsers use the declared fallbacks when the fonts are not installed locally.
- The pages use semantic landmarks, skip links, visible keyboard focus, and reduced-motion styles. Each page has its own title and description.

## Preview the custom 404 page

For local development, run `python3 .env/dev_server.py` from the repository root,
then open
`http://127.0.0.1:8000/missing/example`. The preview serves [404.html](./404.html)
with HTTP status 404. Opening the file directly or using a generic static server
does not test custom error handling. On a deployed site, the hosting server
must serve the same file for missing URLs.

## Updating the site

| To change | Edit |
| --- | --- |
| Introduction, About copy, or homepage links | [`index.html`](./index.html). |
| Project cards and order | [`data/featured-projects.json`](./data/featured-projects.json). Each record takes a string `title`, a string `description`, a `technologies` array of strings, and an HTTPS GitHub `repository` URL. Keep both HTML fallback lists in sync when titles or links change. |
| Skill tiles and order | [`data/skills.json`](./data/skills.json). Each record takes a `name` and an `icon` filename (lowercase letters, numbers, or hyphens followed by `.svg`). Put new icons in [`assets/icons/`](./assets/icons/) and update the homepage fallback list. |
| Social profiles | [`pages/contact.html`](./pages/contact.html); check the GitHub link in the [homepage footer](./index.html) if that profile changes. |
| Portrait | [`shatrujit-biswal-portrait.png`](./assets/images/projects/shatrujit-biswal-portrait.png) is used on both Home and Contact. Update both image references and dimensions if the replacement filename or size changes. |
| Shared colors, spacing, or layout | Start with [`themes.css`](./css/themes.css) for colors, [`variables.css`](./css/variables.css) for tokens, and [`components.css`](./css/components.css) for section layouts. Check both themes after changing shared styles. |
