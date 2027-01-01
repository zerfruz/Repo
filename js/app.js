
import { router } from "./route/router.js";

function initApp() {
    const app = document.querySelector("#app");

    if (!app) {
        console.error("Application root #app tidak ditemukan.");
        return;
    }

    // Application Layout
    app.innerHTML = `
        <header>
            <div class="header-brand">
                <img
                    src="../assets/profile.svg"
                    class="profile-logo"
                    alt="Profile"
                >
                <a href="/" class="header-logo">
                    Zerfruz Library
                </a>
            </div>
            <nav class="header-nav">
                <a href="/" data-link>Home</a>
                <a href="#code" data-link>Code</a>
                <a href="#about" data-link>About</a>
            </nav>
            <div class="header-actions">
                <button class="theme-toggle" data-theme-toggle>
                    <i class="fa-solid fa-moon"></i>
                </button>
                <a href="#add" class="profile-button" aria-label="Add Component">
                    <i class="fa-solid fa-file-circle-plus" style="font-size: var(--font-size-lg);"></i>
                    add component
                </a>
            </div>
        </header>
        <main id="page-container"></main>
    `;

    // Initialize application
    initTheme();
    initNavigation();
    router();
}

// Theme Management
function initTheme() {
    const themeButton = document.querySelector("[data-theme-toggle]");
    const root = document.documentElement;

    const savedTheme = localStorage.getItem("theme");

    root.dataset.theme =
        savedTheme === "light" ? "light" : "dark";

    function updateThemeButton() {
        const isDark = root.dataset.theme === "dark";

        themeButton.innerHTML = isDark
            ? '<i class="fa-solid fa-moon"></i>'
            : '<i class="fa-solid fa-sun"></i>';

        themeButton.setAttribute(
            "aria-label",
            isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap"
        );
    }

    themeButton.addEventListener("click", () => {
        const nextTheme =
            root.dataset.theme === "dark" ? "light" : "dark";

        root.dataset.theme = nextTheme;

        localStorage.setItem("theme", nextTheme);

        updateThemeButton();
    });

    updateThemeButton();
}


function initNavigation() {
    const navLinks = document.querySelectorAll(
        ".header-nav a[data-link]"
    );

    function updateActiveLink() {
        const currentPath = window.location.pathname;
        const currentHash = window.location.hash;

        navLinks.forEach(link => {
            const target = new URL(
                link.getAttribute("href"),
                window.location.origin
            );

            const isActive =
                target.pathname === currentPath &&
                target.hash === currentHash;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("hashchange", updateActiveLink);
    window.addEventListener("popstate", updateActiveLink);

    updateActiveLink();
}


// Application Entry Point
document.addEventListener("DOMContentLoaded", initApp);
