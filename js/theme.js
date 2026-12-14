
/* =========================================
   PORTFOLIO — THEME MANAGEMENT
   ========================================= */

const STORAGE_KEY = "portfolio-theme";

const root = document.documentElement;

const systemTheme = window.matchMedia(
    "(prefers-color-scheme: dark)"
);

const themeToggle = document.getElementById(
    "theme-toggle"
);

const validThemes = ["light", "dark"];


/* Read saved preference */
function getSavedTheme() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        return validThemes.includes(saved)
            ? saved
            : null;

    } catch (error) {
        return null;
    }
}


/* Detect system preference */
function getSystemTheme() {
    return systemTheme.matches
        ? "dark"
        : "light";
}


/* Current manual preference */
let currentPreference = getSavedTheme();


/* Determine active theme */
function getEffectiveTheme() {
    return currentPreference || getSystemTheme();
}


/* Apply theme */
function applyTheme() {

    const effectiveTheme = getEffectiveTheme();

    if (currentPreference) {
        root.setAttribute(
            "data-theme",
            currentPreference
        );
    } else {
        root.removeAttribute("data-theme");
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-checked",
            String(effectiveTheme === "dark")
        );
    }
}


/* Save manual preference */
function saveTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
        // Theme switching works without storage.
    }
}


/* Toggle between day and night */
function toggleTheme() {

    currentPreference =
        getEffectiveTheme() === "dark"
            ? "light"
            : "dark";

    applyTheme();

    saveTheme(currentPreference);
}


/* Handle clicks anywhere on the switch */
if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
}


/* Follow system preference automatically */
systemTheme.addEventListener("change", () => {
    if (!currentPreference) {
        applyTheme();
    }
});


/* Synchronize across browser tabs */
window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
        currentPreference = getSavedTheme();
        applyTheme();
    }
});


/* Initialize theme */
applyTheme();
