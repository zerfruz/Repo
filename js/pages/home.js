
export function renderHome(container) {

    container.innerHTML = `
        <section class="home-page">

            <!-- HERO -->
            <header class="home-hero">

                <span class="hero-label">
                    UI COMPONENT LIBRARY
                </span>

                <h1>
                    Build Better Interfaces,
                    <span>One Component at a Time.</span>
                </h1>

                <p>
                    A collection of reusable UI components,
                    practical examples, and source code to help
                    you build modern web interfaces faster.
                </p>

            </header>


            <!-- FEATURES -->
            <section class="home-features">

                <article class="feature-card">

                    <div class="feature-icon">
                        <i class="fa-solid fa-layer-group"></i>
                    </div>

                    <h3>
                        Component Collection
                    </h3>

                    <p>
                        Explore a collection of reusable
                        interface components for your projects.
                    </p>

                </article>


                <article class="feature-card">

                    <div class="feature-icon">
                        <i class="fa-solid fa-code"></i>
                    </div>

                    <h3>
                        Clean Source Code
                    </h3>

                    <p>
                        Access HTML, CSS, and JavaScript
                        implementations of every component.
                    </p>

                </article>


                <article class="feature-card">

                    <div class="feature-icon">
                        <i class="fa-solid fa-eye"></i>
                    </div>

                    <h3>
                        Live Preview
                    </h3>

                    <p>
                        See how components look and behave
                        before using them in your projects.
                    </p>

                </article>

            </section>


            <!-- GETTING STARTED -->
            <section class="home-getting-started">

                <div class="getting-started-content">

                    <span class="section-label">
                        GETTING STARTED
                    </span>

                    <h2>
                        Everything you need
                        to get started.
                    </h2>

                    <p>
                        Browse the component library, explore
                        available examples, and discover how
                        each component is built.
                    </p>

                </div>

                <div class="getting-started-decoration">
                    <i class="fa-solid fa-arrow-right"></i>
                </div>

            </section>


            <!-- FOOTER -->
            <footer class="home-footer">

                <p>
                    Designed for developers.
                    Built for better interfaces.
                </p>

            </footer>

        </section>
    `;
}
