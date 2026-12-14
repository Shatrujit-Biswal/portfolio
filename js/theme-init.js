
/* =========================================
   PORTFOLIO — EARLY THEME INITIALIZATION
   ========================================= */

(function () {
    "use strict";

    try {
        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "light" || savedTheme === "dark") {
            document.documentElement.setAttribute(
                "data-theme",
                savedTheme
            );
        } else {
            document.documentElement.removeAttribute("data-theme");
        }
    } catch (error) {
        // Fall back to the system theme if storage is unavailable.
        document.documentElement.removeAttribute("data-theme");
    }
})();
