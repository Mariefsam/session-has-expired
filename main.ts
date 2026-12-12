// One-line entry for the "Your Session Has Expired: The One-Line Version That Hurts" bounty.
// The expired-session notice rewritten as one funny, painful line.
// The line is assembled from its two beats (setup + punchline) so the
// structure of the joke is visible in the code; the joined output is the
// entry text, written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "You were logged out for inactivity while typing";
// The em dash plus surrounding spaces is the beat break between the two
// halves of the joke: setup, pause, punchline. Kept as one named separator
// so the assembly of the line stays obvious in the code.
const SEPARATOR = " — ";
const PUNCHLINE =
  "the system watched you work for three hours, then decided you were a ghost.";

const LINE = SETUP + SEPARATOR + PUNCHLINE;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
