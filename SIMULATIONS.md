# Puzzle simulation interface

Every puzzle contains one self-contained ES module, `simulation.js`. It has no imports, external assets, global browser dependencies, or network calls.

```js
export function runTrial(random) {
  // random() is supplied by the app and returns a number in [0, 1).
  return {
    value: 0,           // 0/1 for a probability; measured quantity for an expectation
    description: '',   // Accessible account of what happened in this trial
    data: {},          // Serializable, puzzle-specific drawing data
  };
}

export function draw(ctx, width, height, trial) {
  // Draw the most recent trial using this CanvasRenderingContext2D.
}
```

The app owns aggregation, the running estimate, trial controls, and seeded randomness. A puzzle module owns the experiment and its illustration. A module must use the supplied generator for every random choice, so a seed and trial sequence reproduce results exactly. Reuse the same generator across successive trials; do not restart it for each trial.

The app fetches a module only from the configured content source and runs it in a sandboxed frame. Module files must be bundled into a single file before publication if the author uses a separate development toolchain. `data` must be serializable, and `value` must be finite.

## What is actually sampled

| ID | Experiment |
| --- | --- |
| `last-seat` | Board all 100 passengers, choosing uniformly among the available seats when required. |
| `extra-coin` | Toss Alice's 11 and Bob's 10 independent coins and compare head counts. |
| `two-patterns` | Toss until HH or HT first appears. |
| `broken-stick` | Select two independent uniform cut locations and test the resulting lengths. |
| `circle-triangle` | Sample three uniform angles and test whether the origin is inside the triangle. |
| `spaghetti` | Uniformly pair all 40 endpoints and trace the resulting closed loops. |
| `red-ant` | Sample positions and directions, advance to the next actual collision, reverse both participating ants, and continue to 100 seconds. Identity stays attached to each ant. |
| `ballot` | Uniformly shuffle 60 Alice votes and 40 Bob votes and inspect every prefix. |
| `prisoners` | Uniformly shuffle all 100 numbers and execute each prisoner's prescribed search, up to 50 openings. |
| `patterns-race` | Toss until the first contiguous HTHHTH; report the number of tosses. |
| `return-to-origin` | Uniformly shuffle ten upsteps and ten downsteps and inspect the full bridge. |
| `fixed-points` | Draw independent uniform numbers until their sum is strictly greater than one; report the number of draws. |

IDs remain permanent even when their display title differs. `patterns-race` and `fixed-points` are expectation experiments; the host must display a sample mean, not a percentage.

## Verification

Run `node scripts/verify-simulations.mjs` from this repository. No dependencies are required. The checks cover seeded reproducibility, output types, finite drawing coordinates, statistical agreement with all twelve independently derived answers, and deterministic stopping-rule cases. The ant checks also cover all initial direction counts, both all-same-direction cases, and the final occupied positions.

The simulation only estimates an answer. Small samples fluctuate, and a single successful or unsuccessful trial is not proof. The HTHHTH waiting-time experiment has substantial variation; a batch of one thousand trials can still differ noticeably from its mathematical expectation.
