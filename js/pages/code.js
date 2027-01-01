
import data from "../data/data.json" with { type: "json" };

const components = data.components;

export function renderCode(container) {

    container.innerHTML = `
        <section class="code-page">

            <div class="page-heading">
                <h2>Code Documentation</h2>
                <p>
                    Browse, explore and copy reusable component source code.
                </p>
            </div>

            <div class="code-toolbar">

                <input
                    type="search"
                    class="code-search"
                    placeholder="Search components..."
                >

                <select class="code-category">
                    <option value="all">All Categories</option>

                    ${[...new Set(components.map(item => item.category))]
            .map(category => `
                            <option value="${category}">
                                ${category}
                            </option>
                        `).join("")}
                </select>

            </div>

            <div class="code-list">

                ${components.map(component => `
                    <article class="code-item" data-id="${component.id}">

                        <div class="code-item-heading">

                            <div>
                                <span>${component.category}</span>
                                <h3>${component.title}</h3>
                                <p>${component.description}</p>
                            </div>

                        </div>

                        <nav class="code-tabs">

                            <button data-language="html" class="active">
                                HTML
                            </button>

                            <button data-language="css">
                                CSS
                            </button>

                            <button data-language="javascript">
                                JavaScript
                            </button>

                            <button class="code-copy">
                                Copy
                            </button>

                        </nav>

                        <div class="code-source">
                            <pre><code></code></pre>
                        </div>

                    </article>
                `).join("")}

            </div>

            <p class="code-empty" hidden>
                No components found.
            </p>

        </section>
    `;

    initCodePage(container);
}


function initCodePage(container) {

    const items = container.querySelectorAll(".code-item");

    items.forEach(item => {

        const component = components.find(
            data => data.id === item.dataset.id
        );

        if (!component) return;

        const tabs = item.querySelectorAll("[data-language]");
        const codeElement = item.querySelector("code");
        const copyButton = item.querySelector(".code-copy");

        let currentLanguage = "html";

        function updateCode(language) {

            currentLanguage = language;

            codeElement.textContent =
                component.code[language] || "// No source code available.";

            tabs.forEach(tab => {
                tab.classList.toggle(
                    "active",
                    tab.dataset.language === language
                );
            });
        }

        tabs.forEach(tab => {

            tab.addEventListener("click", () => {
                updateCode(tab.dataset.language);
            });

        });

        copyButton.addEventListener("click", async () => {

            try {

                await navigator.clipboard.writeText(
                    component.code[currentLanguage] || ""
                );

                copyButton.textContent = "Copied!";

                setTimeout(() => {
                    copyButton.textContent = "Copy";
                }, 1500);

            } catch (error) {

                console.error("Copy failed:", error);
                copyButton.textContent = "Failed";

            }

        });

        updateCode("html");

    });

    // Search and Category Filter
    const search = container.querySelector(".code-search");
    const category = container.querySelector(".code-category");
    const empty = container.querySelector(".code-empty");

    function filterComponents() {

        const query = search.value.toLowerCase();
        const selectedCategory = category.value;

        let visible = 0;

        items.forEach(item => {

            const component = components.find(
                data => data.id === item.dataset.id
            );

            const matchesSearch =
                component.title.toLowerCase().includes(query) ||
                component.description.toLowerCase().includes(query);

            const matchesCategory =
                selectedCategory === "all" ||
                component.category === selectedCategory;

            const show = matchesSearch && matchesCategory;

            item.hidden = !show;

            if (show) visible++;

        });

        empty.hidden = visible !== 0;

    }

    search.addEventListener("input", filterComponents);
    category.addEventListener("change", filterComponents);

}
