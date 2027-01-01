const TAGS = ("div span p a img button input label form ul ol li nav header main " +
    "section article footer h1 h2 h3 h4 h5 h6 table thead tbody tr th td " +
    "select option textarea iframe video svg br hr").split(" ");

const VOID = ["img", "input", "br", "hr", "meta", "link", "source"];

const SPECIAL = {
    a: '<a href="$1">$0</a>',
    img: '<img src="$1" alt="$2">',
    input: '<input type="${1:text}" name="$2">'
};

let registered = false;

export function setupHtmlAssist(monaco, editor) {

    // provider cukup didaftarkan sekali, walau halaman dirender berkali-kali
    if (!registered) {
        registered = true;

        monaco.languages.registerCompletionItemProvider("html", {
            provideCompletionItems(model, position) {
                const word = model.getWordUntilPosition(position);
                const before = model.getLineContent(position.lineNumber)
                    .slice(0, word.startColumn - 1);

                // di dalam tag, biarkan saran bawaan Monaco yang bekerja
                if (/<[^>]*$/.test(before)) return { suggestions: [] };

                const range = new monaco.Range(
                    position.lineNumber, word.startColumn,
                    position.lineNumber, word.endColumn
                );

                return {
                    suggestions: TAGS.map(tag => ({
                        label: tag,
                        kind: monaco.languages.CompletionItemKind.Snippet,
                        detail: `<${tag}>`,
                        insertText: SPECIAL[tag] ||
                            (VOID.includes(tag) ? `<${tag}>` : `<${tag}>$0</${tag}>`),
                        insertTextRules:
                            monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                        range
                    }))
                };
            }
        });
    }

    // tutup tag otomatis saat mengetik ">"
    editor.onDidType(text => {
        if (text !== ">") return;

        const position = editor.getPosition();
        const before = editor.getModel()
            .getLineContent(position.lineNumber)
            .slice(0, position.column - 1);

        const match = before.match(/<([a-zA-Z][\w-]*)(\s[^<>]*)?>$/);

        if (!match || before.endsWith("/>") ||
            VOID.includes(match[1].toLowerCase())) return;

        editor.executeEdits(
            "close-tag",
            [{
                range: new monaco.Range(
                    position.lineNumber, position.column,
                    position.lineNumber, position.column
                ),
                text: `</${match[1]}>`
            }],
            [new monaco.Selection(
                position.lineNumber, position.column,
                position.lineNumber, position.column
            )]
        );
    });
}