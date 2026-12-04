import { mkdirSync, writeFileSync } from "node:fs";
// Wallet horoscope for next week: one line, at most twenty words.

const horoscope: string =
  "Saturn buries your dead coin Monday, you sell your shovel Wednesday, Friday corpse 10x's without you: spoon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", horoscope + "\n", "utf8");
