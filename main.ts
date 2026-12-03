// One-Star Earth: An Alien's Verdict — a deterministic program writing one review text.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 250 characters, not only whitespace.
// Gate: the review stays within two sentences, with one specific grievance and a closing verdict.
// Determinism: no input, clock, environment, network, or randomness is read or used.
// Determinism: every run writes the same fixed text, so repeated runs produce identical bytes.
// Determinism: the output directory is created if needed, then the single fixed text is written.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The hotel listed gravity as a complimentary amenity, then charged me for the stairs, the lift, and a towel folded into a shape I was expected to admire. One star; I would not return, even if the planet offered me a refund in rain.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
