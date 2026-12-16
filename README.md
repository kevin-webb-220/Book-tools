# Book-tools

Small plain-text book statistics utility by Helen Saputra (Mataram). Requires Node.js 18+; no dependencies.

| File | Purpose |
| --- | --- |
| `index.js` | Reusable statistics function and file CLI |
| `test.js` | Deterministic, in-memory assertions |
| `.gitignore` | Local artifacts to leave untracked |

## Run

```sh
node index.js manuscript.txt
node test.js
```

The CLI reads UTF-8 and prints JSON. Missing arguments or read errors set exit code 1.

## Use

```js
const { bookStats } = require('./index.js');
console.log(bookStats('Hello, reader!', 250));
// { words: 2, characters: 14, paragraphs: 1, readingMinutes: 1 }
```

| Metric | Rule |
| --- | --- |
| Words | Unicode letter/number runs with attached combining marks; internal apostrophes stay together |
| Characters | Unicode code points, including whitespace |
| Paragraphs | Nonempty text blocks separated by blank lines |
| Reading minutes | Words divided by the positive reading rate, rounded up |

The default rate is 250 words per minute. Empty text has zero minutes. Word counting is heuristic, not language-aware segmentation. Standalone combining marks do not count as words. Characters are code points, not displayed graphemes.
