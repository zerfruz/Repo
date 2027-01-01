
import data from "../data/data.json" with { type: "json" };
import { setupHtmlAssist } from "../untils/htmlAssist.js";
const MONACO_VERSION = "0.52.2";

const MONACO_BASE_URL =
    `https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/${MONACO_VERSION}/min/`;

let monacoLoader = null;
let activeEditors = null;

export async function renderAdd(container) {

    const components = Array.isArray(data)
        ? [...data]
        : [...(data.components || [])];

    const categories = [
        ...new Set(
            components
                .map(component => component.category?.trim())
                .filter(Boolean)
        )
    ];

    // Dispose previous editors
    if (activeEditors) {
        Object.values(activeEditors).forEach(editor => {
            editor.dispose();
        });

        activeEditors = null;
    }

    // Render form
    container.innerHTML = `

        <section class="add-page">

            <div class="page-heading">
                <h2>Add New Component</h2>
                <p>Create and register a new UI component.</p>
            </div>

            <form class="add-form">

                <!-- COMPONENT INFORMATION -->

                <div class="form-section">

                    <h3>Component Information</h3>

                    <div class="form-group">

                        <label for="component-title">
                            Component Title
                        </label>

                        <input
                            type="text"
                            id="component-title"
                            name="title"
                            placeholder="Example: Flexbox"
                            required
                        >

                    </div>

                    <div class="form-group">

                        <label for="component-description">
                            Component Description
                        </label>

                        <textarea
                            id="component-description"
                            name="description"
                            placeholder="Describe your component..."
                            rows="4"
                            required
                        ></textarea>

                    </div>

                </div>


                <!-- CATEGORY -->

                <div class="form-section">

                    <h3>Component Category</h3>

                    <div class="category-options">

                        <label class="radio-option">

                            <input
                                type="radio"
                                name="category-type"
                                value="existing"
                                ${categories.length ? "checked" : ""}
                                ${categories.length ? "" : "disabled"}
                            >

                            Existing Category

                        </label>

                        <label class="radio-option">

                            <input
                                type="radio"
                                name="category-type"
                                value="new"
                                ${categories.length ? "" : "checked"}
                            >

                            New Category

                        </label>

                    </div>


                    <!-- EXISTING CATEGORY -->

                    <div
                        class="form-group"
                        id="existing-category"
                    >

                        <label for="component-category">
                            Select Category
                        </label>

                        <select
                            id="component-category"
                            name="category"
                            ${categories.length ? "required" : "disabled"}
                        >

                            <option value="">
                                Select a category
                            </option>

                            ${categories.map(category => `
                                <option value="${escapeHTML(category)}">
                                    ${escapeHTML(category)}
                                </option>
                            `).join("")}

                        </select>

                    </div>


                    <!-- NEW CATEGORY -->

                    <div
                        class="form-group"
                        id="new-category"
                        hidden
                    >

                        <label for="new-category-name">
                            New Category Name
                        </label>

                        <input
                            type="text"
                            id="new-category-name"
                            name="new-category"
                            placeholder="Example: Navigation"
                            disabled
                        >

                    </div>

                </div>


                <!-- SOURCE CODE -->

                <div class="form-section">

                    <h3>Source Code</h3>

                    <!-- HTML -->

                    <div class="form-group">

                        <label for="html-editor">
                            HTML
                        </label>

                        <div
                            id="html-editor"
                            class="code-editor">
                        </div>

                    </div>


                    <!-- CSS -->

                    <div class="form-group">

                        <label for="css-editor">
                            CSS
                        </label>

                        <div
                            id="css-editor"
                            class="code-editor">
                        </div>

                    </div>


                    <!-- JAVASCRIPT -->

                    <div class="form-group">

                        <label for="javascript-editor">
                            JavaScript
                        </label>

                        <div
                            id="javascript-editor"
                            class="code-editor">
                        </div>

                    </div>

                </div>


                <!-- FORM ACTIONS -->

                <div class="form-actions">

                    <button
                        type="reset"
                        class="reset-button"
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        class="submit-button"
                    >
                        Add Component
                    </button>

                </div>

            </form>

        </section>

    `;

    const form = container.querySelector(".add-form");

    const existingCategory =
        container.querySelector("#existing-category");

    const newCategory =
        container.querySelector("#new-category");

    const categorySelect =
        container.querySelector("#component-category");

    const categoryInput =
        container.querySelector("#new-category-name");

    const categoryRadios =
        container.querySelectorAll('[name="category-type"]');

    function updateCategory() {

        const selectedType =
            form.querySelector(
                '[name="category-type"]:checked'
            )?.value;

        const isNew = selectedType === "new";

        existingCategory.hidden = isNew;
        newCategory.hidden = !isNew;

        categorySelect.disabled = isNew || !categories.length;
        categorySelect.required = !isNew && categories.length > 0;

        categoryInput.disabled = !isNew;
        categoryInput.required = isNew;

    }

    categoryRadios.forEach(radio => {
        radio.addEventListener("change", updateCategory);
    });

    updateCategory();

    const submitButton =
        form.querySelector(".submit-button");

    submitButton.disabled = true;
    submitButton.textContent = "Loading Editors...";

    let editors;

    try {

        editors = await initCodeEditors(container);

    } catch (error) {

        console.error("Monaco initialization failed:", error);

        submitButton.textContent = "Editor Failed to Load";

        container.querySelectorAll(".code-editor").forEach(editor => {

            editor.textContent =
                "Failed to load Monaco Editor. Check your internet connection.";

        });

        return;

    }


    // Check whether page is still active
    if (!container.contains(form)) {

        Object.values(editors).forEach(editor => editor.dispose());

        return;

    }

    activeEditors = editors;

    submitButton.disabled = false;
    submitButton.textContent = "Add Component";

    form.addEventListener("reset", () => {

        requestAnimationFrame(() => {

            updateCategory();

            if (activeEditors !== editors) return;

            editors.htmlEditor.setValue("");
            editors.cssEditor.setValue("");
            editors.javascriptEditor.setValue("");

            editors.htmlEditor.focus();

        });

    });

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (activeEditors !== editors) return;

        const formData = new FormData(form);

        const title =
            formData.get("title")?.trim() || "";

        const description =
            formData.get("description")?.trim() || "";

        const categoryType =
            formData.get("category-type");

        const category = categoryType === "new"
            ? formData.get("new-category")?.trim()
            : formData.get("category")?.trim();


        // Validation
        if (!title || !description) {

            alert("Please complete all component information.");

            return;

        }

        if (!category) {

            alert("Please select or create a category.");

            return;

        }


        // Check duplicate category
        if (
            categoryType === "new" &&
            categories.some(
                item => item.toLowerCase() === category.toLowerCase()
            )
        ) {

            alert(
                "This category already exists. Please select the existing category."
            );

            return;

        }


        // Get editor values
        const html = editors.htmlEditor.getValue();

        const css = editors.cssEditor.getValue();

        const javascript = editors.javascriptEditor.getValue();


        // Validate HTML
        if (!html.trim()) {

            alert("HTML source code cannot be empty.");

            editors.htmlEditor.focus();

            return;

        }


        // Generate ID
        const id = generateID(title, components);


        // Create component
        const newComponent = {

            id,

            title,

            description,

            category,

            code: {
                html,
                css,
                javascript
            },

            created_at: new Date()
                .toISOString()
                .slice(0, 10),

            updated_at: null

        };


        // Update local data
        components.push(newComponent);


        // Export JSON
        downloadJSON({
            components
        });


        alert("Component successfully created!");

        form.reset();

    });

}

function loadMonaco() {

    if (window.monaco) {
        return Promise.resolve(window.monaco);
    }

    if (monacoLoader) {
        return monacoLoader;
    }

    monacoLoader = new Promise((resolve, reject) => {

        const script = document.createElement("script");

        script.src = MONACO_BASE_URL + "vs/loader.js";

        script.onload = () => {

            window.MonacoEnvironment = {

                getWorkerUrl: () => {

                    const workerCode = `

                        self.MonacoEnvironment = {
                            baseUrl: "${MONACO_BASE_URL}"
                        };

                        importScripts(
                            "${MONACO_BASE_URL}vs/base/worker/workerMain.js"
                        );

                    `;

                    return URL.createObjectURL(
                        new Blob(
                            [workerCode],
                            { type: "text/javascript" }
                        )
                    );

                }

            };

            window.require.config({

                paths: {
                    vs: MONACO_BASE_URL + "vs"
                }

            });

            window.require(
                ["vs/editor/editor.main"],
                () => resolve(window.monaco),
                reject
            );

        };

        script.onerror = () => {
            reject(new Error("Failed to load Monaco Loader."));
        };

        document.head.appendChild(script);

    });

    return monacoLoader;

}

async function initCodeEditors(container) {

    const monaco = await loadMonaco();

    const isLight =
        document.documentElement.dataset.theme === "light";


    // Shared options
    const options = {

        automaticLayout: true,

        minimap: {
            enabled: false
        },

        fontSize: 13,

        fontFamily: "Consolas, monospace",

        fontLigatures: true,

        tabSize: 4,

        insertSpaces: true,

        wordWrap: "on",

        scrollBeyondLastLine: false,

        lineNumbers: "on",

        roundedSelection: false,

        padding: {
            top: 15,
            bottom: 15
        },

        // Suggestions
        suggestOnTriggerCharacters: true,

        quickSuggestions: {
            other: true,
            comments: false,
            strings: true
        },

        acceptSuggestionOnEnter: "on",

        suggestSelection: "first",

        snippetSuggestions: "inline",

        // Formatting
        formatOnPaste: true,

        formatOnType: true,

        // Automatic brackets
        autoClosingBrackets: "always",

        autoClosingQuotes: "always",

        // Important:
        // HTML tag closing is handled by htmlAssist.js
        autoClosingTags: false,

        autoIndent: "full",

        // Suggestions outside editor boundaries
        fixedOverflowWidgets: true,

        // Bracket guides
        bracketPairColorization: {
            enabled: true
        },

        guides: {
            bracketPairs: true,
            indentation: true
        },

        renderLineHighlight: "all",

        overviewRulerBorder: false,

        hideCursorInOverviewRuler: true,

        theme: isLight ? "vs" : "vs-dark"

    };

    const htmlEditor = monaco.editor.create(
        container.querySelector("#html-editor"),
        {
            ...options,
            language: "html",
            value: "",
            ariaLabel: "HTML Code Editor"
        }
    );


    // HTML ASSIST
    setupHtmlAssist(monaco, htmlEditor);

    const cssEditor = monaco.editor.create(
        container.querySelector("#css-editor"),
        {
            ...options,
            language: "css",
            value: "",
            ariaLabel: "CSS Code Editor"
        }
    );

    const javascriptEditor = monaco.editor.create(
        container.querySelector("#javascript-editor"),
        {
            ...options,
            language: "javascript",
            value: "",
            ariaLabel: "JavaScript Code Editor"
        }
    );

    return {

        htmlEditor,
        cssEditor,
        javascriptEditor

    };

}

function generateID(title, components) {

    const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    let id = slug || "component";

    let counter = 1;

    while (components.some(component => component.id === id)) {

        id = `${slug || "component"}-${counter}`;

        counter++;

    }

    return id;

}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[char]);

}

function downloadJSON(data) {

    const json = JSON.stringify(data, null, 4);

    const blob = new Blob(
        [json],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "data.json";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

}
