
export function renderAbout(container) {

    container.innerHTML = `
        <section class="about-page">

            <div class="page-heading">
                <h2>About Us</h2>
                <p>
                    Learn more about our component library.
                </p>
            </div>

            <section class="about-hero">

                <span class="about-label">
                    ABOUT THE PROJECT
                </span>

                <h1>
                    Build better interfaces
                    with reusable components.
                </h1>

                <p>
                    A collection of reusable UI components designed
                    to help developers build interfaces more efficiently.
                </p>

            </section>

            <section class="about-section">

                <div class="about-section-heading">
                    <span>01 / INTRODUCTION</span>
                    <h2>What is Component Library?</h2>
                </div>

                <p>
                    Component Library is a documentation platform
                    that provides reusable interface components,
                    source code examples, and visual previews.

                    It helps developers understand how components
                    work and how to implement them in their projects.
                </p>

            </section>

            <section class="about-section">

                <div class="about-section-heading">
                    <span>02 / PURPOSE</span>
                    <h2>Our Purpose</h2>
                </div>

                <div class="about-grid">

                    <article class="about-card">
                        <h3>Reusable</h3>
                        <p>
                            Create reusable components that can be
                            implemented across different projects.
                        </p>
                    </article>

                    <article class="about-card">
                        <h3>Documentation</h3>
                        <p>
                            Provide clear documentation and source
                            code examples for developers.
                        </p>
                    </article>

                    <article class="about-card">
                        <h3>Accessibility</h3>
                        <p>
                            Make component references easier to
                            explore, understand and use.
                        </p>
                    </article>

                </div>

            </section>

            <section class="about-section">

                <div class="about-section-heading">
                    <span>03 / TECHNOLOGY</span>
                    <h2>Built With</h2>
                </div>

                <div class="about-tech">

                    <span>HTML5</span>
                    <span>CSS3</span>
                    <span>JavaScript</span>
                    <span>JSON</span>

                </div>

            </section>

            <footer class="about-footer">
                <p>Component Library</p>
                <span>Made for developers.</span>
            </footer>

        </section>
    `;

}