import { mkdirSync, writeFileSync } from "node:fs";

const line = "Day 7 and I kept one green leaf to point at the empty watering can like evidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
