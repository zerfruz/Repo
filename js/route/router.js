
import { renderHome } from "../pages/home.js";
import { renderCode } from "../pages/code.js";
import { renderAbout } from "../pages/about.js";
import { renderAdd } from "../pages/add.js";

// Route Configuration
const routes = {
    home: renderHome,
    code: renderCode,
    about: renderAbout,
    add: renderAdd
};

// Router Initialization
export function router() {
    const pageContainer = document.querySelector("#page-container");

    if (!pageContainer) {
        console.error("Page container tidak ditemukan.");
        return;
    }

    function navigate() {
        const currentRoute = location.hash.slice(1) || "home";

        const page = routes[currentRoute];

        // Handle 404
        if (!page) {
            pageContainer.innerHTML = `
                <section class="error-page">
                    <h2>404 - Page Not Found</h2>
                    <p>Halaman yang kamu cari tidak ditemukan.</p>
                    <a href="#home">Kembali ke Home</a>
                </section>
            `;

            return;
        }

        // Render Page
        page(pageContainer);
    }

    window.addEventListener("hashchange", navigate);

    navigate();
}
