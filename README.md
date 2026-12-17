# Probably Wrong · puzzle library

Twelve probability puzzles about finding the right way to think: three each in Easy, Intermediate, Hard, and Outrageous. Each package includes an original statement, a diagram, two written hints, a full explanation, recognizable wrong-answer feedback, references, and a custom Monte Carlo experiment.

The companion [Probably Wrong app](https://github.com/ganeshapp/probably-wrong) loads the published catalog independently of its own releases. This repository is a static content source; it needs no application server or database.

## Repository layout

```text
catalog.json
puzzles/
  last-seat/
    puzzle.json
    diagram.svg
    simulation.js
  ...
scripts/
  validate.mjs
  verify-simulations.mjs
```

The catalog contains stable IDs, display metadata, and relative paths to the packages. The package is the source of truth for its question and answer. All asset and module paths are relative to the package's `puzzle.json`.

## Add or revise a puzzle

1. Create a new directory under `puzzles/` with a unique, permanent ID. Use lowercase letters, digits, and hyphens.
2. Copy the structure of an existing `puzzle.json`. Write the precise random experiment and a fully checked solution before writing the hints.
3. Add an accessible SVG diagram, with a `title` and `desc`. A statement diagram must not reveal a hidden reduction.
4. Write a self-contained `simulation.js` implementing the [simulation interface](SIMULATIONS.md). Simulate the stated process, rather than returning a success with the already-known answer probability.
5. Add the puzzle to `catalog.json`. Keep the ID permanent when changing its title. Increment the package's numeric `version` when its contents change, and update the catalog's `version` for publication.
6. Run `npm run validate` and `npm test`, then commit and push. The publishing workflow validates before deploying the static catalog and packages to GitHub Pages.

Existing puzzle IDs `patterns-race` and `fixed-points` were retained during editorial selection. Their display titles are **The waiting game** and **One more number**; both measure an expected count, not a probability.

## Content conventions

- `schemaVersion` describes the file format. It is currently `1`.
- `difficulty` is `easy`, `intermediate`, `hard`, or `outrageous`. The first-edition ratings are editorial estimates, intended for later calibration with players.
- `minutes` is a rough thinking-time estimate, not a timer or a promise.
- `question`, hint text, and solution bodies may contain inline LaTeX between `$` delimiters.
- `answer.expression` and `solution.steps[].math` contain LaTeX for display. `answer.value` is the finite numeric value used by the checker. Formula input is evaluated by the app separately.
- `answer.kind` and `simulation.kind` must agree. Use `probability` for 0/1 outcomes and `expectation` for measured quantities. Expectations also need an appropriate unit, such as `draws` or `tosses`.
- `hints` contains exactly two written hints. The app's third level is the experiment, and revealing it does not automatically reveal the proof.
- `misconceptions` matches specific numerical mistakes and supplies relevant feedback. The generic tone belongs to the app.
- `sources` records mathematical references. Statements, explanations, and diagrams here are independently written; links point to supporting works rather than embedding their text or artwork.

Choose tolerances deliberately. Rounded numerical answers should be usable, while a meaningful wrong derivation should remain distinguishable. In the red-ant puzzle, omitting the two all-same-direction outcomes produces a very close but incorrect answer, so its tolerance is tighter.

## Verification

The content validator checks package structure, numeric bounds, catalog consistency, relative asset paths, and the presence of all referenced files. The simulation checks exercise actual experiments with seeded randomness, compare sample means with independently derived results, and check deterministic edge cases.

See [EDITORIAL.md](EDITORIAL.md) for the collection's deductions, answer values, and spoiler boundaries. That document and the `answer` / `solution` fields contain spoilers by design. This is a public learning resource, not a secure examination system.
