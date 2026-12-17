# Editorial notes · first collection

This is an author-facing document and contains answers. The collection is designed to test more than one kind of puzzle experience: discrete choices, geometry, motion, connections, permutations, path counting, and stopping times. Difficulty measures the expected effort to discover the reduction, with ratings to be calibrated through play.

## Collection matrix

| Level | Puzzle | Central deduction | Experiment measures | Exact answer |
| --- | --- | --- | --- | --- |
| Easy | The last seat | Only the first and last assigned seats can remain; they are symmetric | Last passenger seated correctly | 1/2 |
| Easy | An unfair advantage? | Complement all tosses to pair Alice wins with non-wins | Alice has strictly more heads | 1/2 |
| Easy | Heads, I win? | The toss immediately after the first head decides both patterns | HH appears before HT | 1/2 |
| Intermediate | Snap decisions | Triangle inequalities become a region in the cut-coordinate plane | Three pieces form a triangle | 1/4 |
| Intermediate | Catch the center | Failure has a unique clockwise semicircle witness | Triangle contains the center | 1/4 |
| Intermediate | A knotty situation | Every open chain retains two loose ends; avoid premature closure | Twenty strings form one loop | product from m=2 to 20 of (2m−2)/(2m−1) |
| Hard | The red ant returns | Pass-through walkers exchange identities; gate crossings give a cyclic shift | Red ant returns after one lap of time | (C(16,8)+2)/2^16 |
| Hard | Ahead of the count | Reflect a prefix through the first tie to pair two failure families | Alice remains strictly ahead | 1/5 |
| Hard | Follow the number | Searches follow permutation cycles; at most one cycle can exceed 50 | All 100 searches succeed | 1−sum from k=51 to 100 of 1/k |
| Outrageous | The waiting game | Fair-betting bookkeeping turns self-overlaps into final bankrolls | Toss count until HTHHTH | 74 |
| Outrageous | Stay above water | Reflect a bad prefix to change a balanced path into an unrestricted one | A balanced 20-step walk never goes below zero | 1/11 |
| Outrageous | One more number | A tail-sum expectation is the sum of simplex volumes | Draw count until uniform increments exceed 1 | e |

Several early puzzles share an answer. They are independent experiments with different reasoning, not steps in a progression of numerical answers. The app should never infer a concept from the difficulty label alone.

## The three reveal levels

1. **Nudge:** redirect attention toward an overlooked feature without supplying a calculation.
2. **Concept:** name the useful mathematical structure or method and connect it to this setup.
3. **Experiment:** run the original random procedure and show evidence about the answer. The experiment does not count as proof, and does not open the written explanation automatically.

The full explanation is organized as a sequence of discoveries. Completing the numeric answer should make that explanation available without implying that entering the number establishes understanding.

## Important distinctions and edge cases

- **Strict versus weak comparisons:** Alice must strictly beat Bob in the extra-coin puzzle. In the ballot puzzle she must strictly lead after every counted vote. The balanced walk, by contrast, may touch zero.
- **Uniformity:** stick cuts are independent locations on the original stick. Circle points are independent uniform angles. String ties are uniform pairs of loose ends. Ballots and step cards are uniformly shuffled.
- **Red ant:** the exact success event includes 0, 8, or 16 clockwise starters. The all-clockwise and all-counterclockwise cases contribute two outcomes beyond the central binomial term. Starting positions are almost surely distinct; multiple simultaneous collisions have probability zero.
- **Prisoners:** the numeric task evaluates a strategy explicitly supplied in the question. It does not claim that the player has discovered or proved optimality of that strategy. The remaining discoveries are its cycle representation and joint success probability.
- **Waiting pattern:** HTHHTH has prefix/suffix matches of lengths 1, 3, and 6. Its mean wait is 2+8+64=74. Inspect every overlapping six-toss window. Inspecting only disjoint blocks would produce a different mean.
- **Uniform increments:** the stopping count includes the draw that first overshoots 1. The mean is e, not the target divided by the mean increment. The tail-sum identity uses n=0 as well as positive n.

## Experiment spoiler boundaries

- Show actual bouncing ants and preserve the red identity. The pass-through representation belongs in the solution.
- Show the strings and ties. Do not show the product of conditional closure probabilities as part of a trial.
- For the prisoner strategy, displaying search steps is permitted because the rule is given in the question. Avoid presenting the long-cycle success test before the conceptual hint.
- Show literal coin tosses in the waiting-pattern experiment. The imaginary betting system belongs in the proof.
- Show increments and the overshoot in One more number. The experiment should display the observed mean, without labeling its limiting value as e before the solution is revealed.

## Mathematical checks

The numerical answers were derived separately from the trial implementations. Statistical tests are secondary checks; they cannot establish an exact formula. Additional deterministic checks cover the all-same-direction ants, stopping boundaries, and seeded reproducibility. The content validator keeps answer types and experiment metrics consistent so expected counts cannot be presented as percentages.

The schema deliberately permits puzzle-specific simulation modules while keeping statements, diagrams, hints, answers, feedback, and explanations separate. Future content can add themes and mechanics without changing these editorial expectations.
