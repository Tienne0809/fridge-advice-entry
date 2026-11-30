import { mkdirSync, writeFileSync } from "node:fs";

// One line of terrible advice from a smart doorbell to its owner.
// Deterministic: the same line on every run. No network, no input, no secrets.
const LINE = "I let the burglar in — he knocked politely, and I have manners.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
