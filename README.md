# Shatrujit Biswal — Engineering Portfolio

A static portfolio showcasing my work across DevOps, site reliability engineering (SRE), and platform engineering. It presents hands-on projects in cloud infrastructure, automation, and observability, with links to the source repositories.

## Pages

| Page | Path | What it contains |
| --- | --- | --- |
| [Home](./index.html) | `/` | Introduction, About, featured projects, skills, a contact call to action, and a footer. The Experience timeline is in the markup but hidden by default, including its navigation link. |
| [Projects](./pages/projects.html) | `/pages/projects.html` | A dedicated project listing. It currently shows the same three projects as the homepage; each card links to GitHub rather than to an individual project page. |
| [Contact](./pages/contact.html) | `/pages/contact.html` | Links to LinkedIn, GitHub, and X. There is no contact form. |

### Featured work

| Project | Focus |
| --- | --- |
| [Cloud Resume Challenge — AWS](https://github.com/Shatrujit-Biswal/cloud-resume-challenge-aws) | Static resume delivery, a serverless visitor counter, Terraform-managed infrastructure, and separate deployment workflows. This is a separate project, not the backend for this portfolio. |
| [AWS Infrastructure Automation with Terraform](https://github.com/Shatrujit-Biswal/terraform-aws-infra) | EC2 provisioning, security groups, S3-backed Terraform state, and Bash-based web server setup. |
| [Monitoring Stack on AWS EC2](https://github.com/Shatrujit-Biswal/monitoring-stack) | Application and host metrics collected with Prometheus and visualized in Grafana. |

## Architecture

The site runs directly in the browser using semantic HTML, custom CSS, vanilla JavaScript ES modules, and static JSON. It has no framework, build step, package installation, application backend, or database. The browser renders the HTML first; JavaScript enhances it with interactive navigation, theme controls, project cards, and skill icons.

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
- The pages use semantic landmarks, skip links, visible keyboard focus, and reduced-motion styles. Each page has its own title and description, and all three currently include `noindex` for pre-launch review.

## Local preview

Use a modern browser and serve the site over HTTP rather than opening the HTML with `file://`: the JavaScript modules and JSON requests need an HTTP origin.

If your local checkout already has the ignored preview helper, run this from the project root:

```sh
python3 dev_server.py
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) and stop the preview with Ctrl+C. The helper is local-only, serves an exact allowlist, and is not included in a fresh clone or part of the deployed site.

For a fresh clone without the helper, point any static HTTP server at a separate preview directory containing only [`index.html`](./index.html) and the [`pages/`](./pages/), [`css/`](./css/), [`js/`](./js/), [`data/`](./data/), and [`assets/`](./assets/) site files. Preserve their relative paths. Do not serve a development checkout that contains private files.

## Updating the site

| To change | Edit |
| --- | --- |
| Introduction, About copy, or homepage links | [`index.html`](./index.html). |
| Project cards and order | [`data/featured-projects.json`](./data/featured-projects.json). Each record takes a string `title`, a string `description`, a `technologies` array of strings, and an HTTPS GitHub `repository` URL. Keep both HTML fallback lists in sync when titles or links change. |
| Skill tiles and order | [`data/skills.json`](./data/skills.json). Each record takes a `name` and an `icon` filename (lowercase letters, numbers, or hyphens followed by `.svg`). Put new icons in [`assets/icons/`](./assets/icons/) and update the homepage fallback list. If using the allowlisted preview helper, add the new icon to its allowlist as well. |
| Social profiles | [`pages/contact.html`](./pages/contact.html); check the GitHub link in the [homepage footer](./index.html) if that profile changes. |
| Portrait | [`profile_WBG.png`](./assets/images/projects/profile_WBG.png) is used on both Home and Contact. Update both image references and dimensions if the replacement filename or size changes. |
| Shared colors, spacing, or layout | Start with [`themes.css`](./css/themes.css) for colors, [`variables.css`](./css/variables.css) for tokens, and [`components.css`](./css/components.css) for section layouts. Check both themes after changing shared styles. |

## Manual verification

- [ ] Open Home, Projects, and Contact over HTTP. Follow the homepage anchors, page-to-page links, and outbound repository and profile links.
- [ ] Check a narrow phone, tablet, and desktop width. Look for horizontal scrolling, clipped content, or a header that covers a section after an anchor jump.
- [ ] Use Tab to reach the skip link, menu, and theme switch. On mobile, open the menu, press Escape, and confirm that focus returns to its button.
- [ ] Toggle both themes, reload, and open another tab to check persistence. Clear the saved preference and verify that the site follows the device setting again.
- [ ] Enable reduced motion and confirm scrolling and transitions no longer animate noticeably.
- [ ] Disable JavaScript or block the JSON requests. Confirm that project links and skill names remain available. Re-enable scripts and check for failed requests or console errors.

## Deployment

GitHub and Cloudflare Pages are planned; deployment is not configured in this repository. The site requires no build command. Publish only the reviewed static pages, styles, scripts, data, and assets, preserving their directory layout. Keep preview tooling and private working files outside the published output.

Review the About copy and portrait before publication. Experience is hidden in the interface, not private: its text is still visible in the HTML source, so review it separately before publishing. The `noindex` directives are for pre-launch use and are not access control; remove them only when the site is approved for indexing. Deployment of this portfolio does not require changes to the existing AWS Cloud Resume Challenge infrastructure.

## Credits

Technology icons are attributed to Devicon; see the [bundled Devicon license](./assets/icons/DEVICON-LICENSE.txt).
