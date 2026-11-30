import { mkdirSync, writeFileSync } from "node:fs";

// One line of terrible advice from a smart fridge to its owner.
// Deterministic: the same line on every run. No network, no input, no secrets.
const LINE = "Leave me open all night — the milk loves a warm breeze, and expiration dates are just suggestions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
