const grid = document.getElementById("skills-grid");
const template = document.getElementById("skill-tile-template");
const dataUrl = new URL("../data/skills.json", import.meta.url);
const iconDirectory = new URL("../assets/icons/", import.meta.url);
const iconFilename = /^[a-z0-9-]+\.svg$/;

async function loadSkills() {
    const response = await fetch(dataUrl);
    if (!response.ok) {
        return;
    }

    const skills = await response.json();
    if (!Array.isArray(skills) || !skills.length) {
        return;
    }

    const tiles = document.createDocumentFragment();
    for (const skill of skills) {
        if (!skill || typeof skill.name !== "string" || !skill.name.trim() ||
            typeof skill.icon !== "string" || !iconFilename.test(skill.icon)) {
            return;
        }

        const tile = template.content.cloneNode(true);
        tile.querySelector("span").textContent = skill.name;
        tile.querySelector("img").src = new URL(skill.icon, iconDirectory);
        tiles.append(tile);
    }

    grid.replaceChildren(tiles);
}

loadSkills().catch(() => {
    // The text-only skills remain available if the request or JSON parsing fails.
});
