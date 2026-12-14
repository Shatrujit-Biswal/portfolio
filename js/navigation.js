/* Mobile disclosure, scroll visibility, and active homepage navigation */
const header = document.querySelector(".site-header");
const navigation = document.getElementById("site-navigation");
const menuToggle = document.getElementById("menu-toggle");
const mobile = window.matchMedia("(width < 1024px)");
const links = Array.from(navigation.querySelectorAll("a")).filter((link) =>
    document.getElementById(link.hash.slice(1))?.hidden === false
);
const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
let navigatingToSection = false;

function setMenuOpen(isOpen) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    header.toggleAttribute("data-menu-open", isOpen);
    // Remove collapsed links from keyboard and assistive technology navigation
    // immediately, even while the visual closing transition is running.
    navigation.inert = mobile.matches && !isOpen;
}

function isMenuOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
}

menuToggle.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
        menuToggle.focus();
        setMenuOpen(false);
    }
});

document.addEventListener("click", (event) => {
    if (isMenuOpen() && !navigation.contains(event.target) && !menuToggle.contains(event.target)) {
        if (navigation.contains(document.activeElement)) {
            menuToggle.focus();
        }
        setMenuOpen(false);
    }
});

navigation.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link && isMenuOpen()) {
        document.getElementById(link.hash.slice(1)).focus({ preventScroll: true });
        setMenuOpen(false);
    }
});

header.addEventListener("click", (event) => {
    if (!event.target.closest(".site-nav a, .site-brand") || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
    }

    navigatingToSection = true;
    header.removeAttribute("data-scroll-hidden");
});

function resumeScrollVisibility() {
    navigatingToSection = false;
}

mobile.addEventListener("change", () => {
    if (mobile.matches && navigation.contains(document.activeElement)) {
        menuToggle.focus();
    }
    setMenuOpen(false);
});

function setActiveSection(section) {
    for (const [index, link] of links.entries()) {
        if (sections[index] === section) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    }
}

function updateActiveSection() {
    const root = document.documentElement;
    const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || header.offsetHeight;
    const atBottom = window.scrollY >= root.scrollHeight - window.innerHeight - 2;
    const hashSection = sections.find((section) => location.hash === "#" + section.id);
    let activeSection = sections[0];
    let activeTop = -Infinity;

    for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top > offset + 2) {
            break;
        }
        // When two panels share a row, keep the selected anchor active.
        if (top !== activeTop || section === hashSection) {
            activeSection = section;
            activeTop = top;
        }
    }

    if (atBottom && window.scrollY > 0) {
        // A short section near the end may be unable to reach the header.
        const hashTop = hashSection?.getBoundingClientRect().top;
        activeSection = hashTop >= offset - 2 && hashTop < window.innerHeight
            ? hashSection
            : sections[sections.length - 1];
    }

    setActiveSection(activeSection);
}

let scrollFrame = 0;
let lastScrollY = window.scrollY;
const scrollThreshold = 8;

function updateHeaderVisibility() {
    const scrollY = Math.max(0, window.scrollY);
    const movement = scrollY - lastScrollY;
    const nearTop = scrollY <= header.offsetHeight;

    header.toggleAttribute("data-scrolled", !nearTop);

    if (nearTop || navigatingToSection || isMenuOpen() || header.querySelector(":focus-visible")) {
        header.removeAttribute("data-scroll-hidden");
    } else if (Math.abs(movement) < scrollThreshold) {
        return;
    } else {
        header.toggleAttribute("data-scroll-hidden", movement > 0);
    }

    lastScrollY = scrollY;
}

function scheduleActiveUpdate() {
    if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(() => {
            scrollFrame = 0;
            updateHeaderVisibility();
            updateActiveSection();
        });
    }
}

function syncHash() {
    const index = links.findIndex((link) => link.hash === location.hash);
    if (index !== -1) {
        setActiveSection(sections[index]);
    }
    scheduleActiveUpdate();
}

window.addEventListener("scroll", scheduleActiveUpdate, { passive: true });
window.addEventListener("scrollend", () => {
    // Keep the header visible through the final frame of a section jump.
    requestAnimationFrame(resumeScrollVisibility);
});
window.addEventListener("wheel", resumeScrollVisibility, { passive: true });
window.addEventListener("touchmove", resumeScrollVisibility, { passive: true });
window.addEventListener("pointerdown", resumeScrollVisibility, { passive: true });
window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        resumeScrollVisibility();
    }
});
window.addEventListener("resize", scheduleActiveUpdate);
window.addEventListener("hashchange", syncHash);
window.addEventListener("pageshow", syncHash);

header.addEventListener("focusin", () => {
    header.removeAttribute("data-scroll-hidden");
});

setMenuOpen(false);
header.setAttribute("data-nav-ready", "");
syncHash();
