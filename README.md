# Expression library tester

Minimal project extracted from UnitCircleDrill: random simplifying problems rendered with KaTeX.

## Run locally

ES modules require an HTTP server (not `file://`).

```bash
npm run serve
```

Then open the URL shown in the terminal (usually `http://localhost:3000`) and open `index.html` or the site root.

## Contents

- `index.html` — true/false quiz; KaTeX (CDN) for math and `./src/problem_generator.js`
- `src/problem_generator.js` — problem generators, `getAllProblemQuizData`, and `generateProblems`
- `src/Expr.js` — expression builder used by the problems
