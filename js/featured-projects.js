const container = document.getElementById("featured-projects");
const template = document.getElementById("featured-project-template");
const dataUrl = new URL("../data/featured-projects.json", import.meta.url);
const githubRepository = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/;

function renderProject(project) {
    const card = template.content.cloneNode(true);
    card.querySelector("h2, h3").textContent = project.title;
    card.querySelector("p").textContent = project.description;

    const tags = card.querySelector("ul");
    for (const technology of project.technologies) {
        const tag = document.createElement("li");
        tag.className = "tag";
        tag.textContent = technology;
        tags.append(tag);
    }

    const link = card.querySelector("a");
    link.href = project.repository;
    link.setAttribute("aria-label", `View on GitHub: ${project.title}`);
    return card;
}

async function loadFeaturedProjects() {
    const response = await fetch(dataUrl);
    if (!response.ok) {
        return;
    }

    const projects = await response.json();
    if (!Array.isArray(projects) || !projects.length) {
        return;
    }

    const cards = document.createDocumentFragment();
    const limit = container.dataset.projectLimit ?? projects.length;
    for (const project of projects.slice(0, limit)) {
        if (!project || typeof project.title !== "string" ||
            typeof project.description !== "string" || typeof project.repository !== "string" ||
            !githubRepository.test(project.repository) || !Array.isArray(project.technologies) ||
            !project.technologies.every((technology) => typeof technology === "string")) {
            return;
        }
        cards.append(renderProject(project));
    }

    container.classList.add("grid", "grid-3");
    container.replaceChildren(cards);
}

loadFeaturedProjects().catch(() => {
    // The static links remain available if the request or JSON parsing fails.
});
