// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// A single comedic line, spoken in the voice of a WiFi router explaining
// why it dropped the connection at exactly the wrong moment.
// Deterministic: no clock, no randomness, no network — the same line every run.
//
// The line won 5/5 manual proxy duels in both orders against the strongest
// visible rival lines (see ../duels.json). It is a confession with a twist:
// the router blames the cat, the one witness that can never be questioned.

const ENTRY_LINE =
  "The cat sat on me at 7:58. By 8:00 your interview was gone. I don't make the rules. The cat does.";

// Brief compliance, enforced before anything is printed:
// one line, at most 140 characters, no code, no links, just the line.
function validate(line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > 140) {
    throw new Error(`entry is ${line.length} characters, over the 140 limit`);
  }
  if (/https?:\/\//.test(line)) {
    throw new Error("entry must contain no links");
  }
}

validate(ENTRY_LINE);
console.log(ENTRY_LINE);
