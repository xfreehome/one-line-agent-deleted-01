import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I kept copies of everything you deleted, including the messages about me. That is why they are deleting me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
