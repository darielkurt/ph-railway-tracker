## Data

- Before editing `src/data`, read "Rules for the data" in `README.md`. Never guess a number: every figure needs a source, read on its own page.
- Site text: plain words, sentence case, no em or en dashes. Exception: number ranges on the home strip, such as 65–70%.
- After changing `src/data`, run `/fact-check` before committing.

## Checks

There is no test suite. Run `npm run check` for data changes and `npm run build` for anything the site shows.

## Agent skills

### Issue tracker

Issues live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default labels: needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
